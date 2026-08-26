"""
Evenzy Backend Application

Flask application factory with CORS, JWT, and SQLAlchemy initialization.
"""

from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_migrate import Migrate

from .config import get_config
from .models import db


jwt = JWTManager()
migrate = Migrate()


def create_app(config_class=None):
    """
    Application factory.

    Args:
        config_class: Optional config class override. Uses environment
                      detection by default.
    """
    app = Flask(__name__)

    # Load configuration
    if config_class:
        app.config.from_object(config_class)
    else:
        app.config.from_object(get_config())

    # Initialize extensions
    db.init_app(app)
    jwt.init_app(app)
    CORS(app, origins=app.config.get("CORS_ORIGINS", "*"))
    migrate.init_app(app, db)

    # Register blueprints
    from .routes import api
    app.register_blueprint(api)

    # Create tables on first request (dev convenience)
    with app.app_context():
        db.create_all()

    # Health check
    @app.route("/health")
    def health():
        return {"status": "ok", "service": "evenzy-api"}, 200

    return app
