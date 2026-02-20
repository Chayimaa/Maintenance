FROM node:20-alpine

ARG MY_UID
ARG MY_GID

RUN apk add chromium gettext shadow dos2unix

RUN deluser node
RUN groupadd -f -g $MY_GID customgroup
RUN useradd -l -o -u "$MY_UID" -g "$MY_GID" node

RUN chown -R "$MY_UID:$MY_GID" /home/node

WORKDIR /home/node/app

COPY init-angular.sh /home/node/app/init-angular.sh
RUN dos2unix /home/node/app/init-angular.sh && chmod +x /home/node/app/init-angular.sh
