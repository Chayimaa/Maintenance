FROM python:3.10

ENV FLASK_APP=app:app

WORKDIR /var/www/html/back

COPY --link . ./

RUN pip3 install -r requirements.txt

COPY --link docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh && sed -i 's/\r$//' /docker-entrypoint.sh

# CMD [ "python3", "-m" , "flask", "--debug", "run", "--host=0.0.0.0"]
ENTRYPOINT [ "/docker-entrypoint.sh"]