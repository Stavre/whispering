# Whispering

Whispering is a microblog platform build as a exercise from Node.js for Beginners book, published by Packt.
Original github repo is [here](https://github.com/PacktPublishing/NodeJS-for-Beginners/tree/main).

## Build

run
```shell
npm run infra:start
```
to start the docker container running the mongo database

run
```shell
npm run start
```
to start the express js server 

## Architecture
Simple Node.js mvc app using express.js, mongodb, and ejs template engine.
Mongoose is used to query data from database.
Database runs inside a docker container. ESlint is used for linting.

## Env file

Provide a .env file with the following:
- MONGODB_URI
- PORT
- SALT_ROUNDS
- JWT_SECRET



## Differences from the book
This repo does not contain unit tests.
Slight changes were made to the frontend js files. The original ones seem to not pass the user id to the backend
when modifying/deleting blog posts.
