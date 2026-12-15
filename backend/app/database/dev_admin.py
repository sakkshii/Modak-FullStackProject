
# import os
# import secrets

# from fastapi import Header, HTTPException

# def require_dev_admin(
#     x_dev_admin_key: str | None = Header(default=None)
# ):
#     if os.getenv("APP_ENV") != "development":
#         raise HTTPException(403, "Development access disabled")

#     expected = os.getenv("DEV_ADMIN_KEY")

#     if not expected or not x_dev_admin_key:
#         raise HTTPException(401, "Admin credentials required")

#     if not secrets.compare_digest(x_dev_admin_key, expected):
#         raise HTTPException(401, "Invalid admin credentials")
