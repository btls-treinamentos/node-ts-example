FROM node:22.13-alpine

WORKDIR /app-backend

COPY package*.json .

RUN npm install

COPY . .


### Database configuration and start migration tools
RUN npm install --save-dev sequelize-cli

COPY entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/entrypoint.sh
ENTRYPOINT ["entrypoint.sh"]

### Start the application in development mode
CMD ["npm", "run", "dev" ] 



