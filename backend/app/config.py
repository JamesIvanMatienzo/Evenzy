"""
Evenzy Backend Configuration

Environment-specific settings for development, testing, and production.
Uses .env file for sensitive values.
"""

import os
from datetime import timedelta
from dotenv import load_dotenv

load_dotenv()


class BaseConfig:
    """Base configuration shared across all environments."""

    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key-change-in-production")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "jwt-dev-secret-change-in-production")
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=24)

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # QR Code storage
    QR_UPLOAD_FOLDER = os.getenv("QR_UPLOAD_FOLDER", os.path.join(os.path.dirname(__file__), "..", "qr_codes"))

    # CORS
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*")

    # Platform fee (in USD)
    PLATFORM_FEE = float(os.getenv("PLATFORM_FEE", "14.50"))


class DevelopmentConfig(BaseConfig):
    """Development configuration — uses SQLite locally."""

    DEBUG = True
    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URI",
        "sqlite:///" + os.path.join(os.path.dirname(__file__), "..", "evenzy_dev.db"),
    )


class TestingConfig(BaseConfig):
    """Testing configuration — in-memory SQLite."""

    TESTING = True
    SQLALCHEMY_DATABASE_URI = "sqlite:///:memory:"
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(seconds=5)


class ProductionConfig(BaseConfig):
    """Production configuration — PostgreSQL."""

    DEBUG = False
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URI")

    @classmethod
    def init_app(cls):
        if not cls.SQLALCHEMY_DATABASE_URI:
            raise ValueError("DATABASE_URI environment variable is required in production")


# Config selector
config_map = {
    "development": DevelopmentConfig,
    "testing": TestingConfig,
    "production": ProductionConfig,
}


def get_config():
    env = os.getenv("FLASK_ENV", "development")
    return config_map.get(env, DevelopmentConfig)
