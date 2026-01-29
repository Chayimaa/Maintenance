FROM node:20-alpine

ARG MY_UID
ARG MY_GID

RUN apk add chromium gettext shadow

# Reconfigure the node user to match host UID/GID when provided.
# - If the target UID already exists (e.g. 0 for root), keep the existing users/groups.
# - If the target GID already exists, reuse that group instead of creating a new one.
RUN if [ -n "$MY_UID" ] && [ -n "$MY_GID" ]; then \
      if getent passwd "$MY_UID" >/dev/null 2>&1; then \
        echo "UID $MY_UID already exists, keeping existing user configuration"; \
      else \
        deluser node; \
        if ! getent group "$MY_GID" >/dev/null 2>&1; then \
          groupadd -g "$MY_GID" customgroup; \
        fi; \
        useradd -l -u "$MY_UID" -g "$MY_GID" node; \
        chown -R "$MY_UID:$MY_GID" /home/node; \
      fi; \
    fi

WORKDIR /home/node/app

