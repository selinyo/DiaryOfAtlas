// npm install @apollo/server express graphql cors
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import express from 'express';
import http from 'http';
import cors from 'cors';
import { typeDefs, resolvers } from './typeDefsAndResolvers/typeDefsAndResolvers';
import mongoose from 'mongoose';

interface MyContext {
  token?: string;
}

export async function startServer(){

// Required logic for integrating with Express
const app = express();
// Our httpServer handles incoming requests to our Express app.
// Below, we tell Apollo Server to "drain" this httpServer,
// enabling our servers to shut down gracefully.
const httpServer = http.createServer(app);

// Same ApolloServer initialization as before, plus the drain plugin
// for our httpServer.
const server = new ApolloServer<MyContext>({
  typeDefs,
  resolvers,
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
});
// Ensure we wait for our server to start
await server.start();

// Set up our Express middleware to handle CORS, body parsing,
// and our expressMiddleware function.
app.use(
  '/',
  cors<cors.CorsRequest>(),
  express.json(),
  // expressMiddleware accepts the same arguments:
  // an Apollo Server instance and optional configuration options
  expressMiddleware(server, {
    context: async ({ req }) => ({ token: req.headers.token }),
  }),
);

// Modified server startup
await new Promise<void>((resolve) =>
  httpServer.listen({ port: 4000 }, resolve),
);
  try {
    await mongoose.connect(
      'mongodb://admin:gogogaga@it2810-30.idi.ntnu.no:27017/atlas?directConnection=true&serverSelectionTimeoutMS=2000&authSource=admin&appName=mongosh+2.3.2',
    );

    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
console.log(`🚀 Server ready at http://localhost:4000/`);
}
startServer();


/*
import { ApolloServer } from 'apollo-server-express';

import { startStandaloneServer } from '@apollo/server/standalone';
import mongoose from 'mongoose';
import { typeDefs, resolvers } from './schemas/typeDefsAndResolvers';
import cors from 'cors';
import { ApolloServerPluginDrainHttpServer } from 'apollo-server-core';
import http from 'http';
import express from 'express';
import { expressMiddleware } from '@apollo/server/express4';




const startServer =async () => {


export
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  app.use((req,res)=>{
    res.status((200));
    res.send("HELLO")
    res.end();
  })

  async function startServer(){
    await server.start();
    server.applyMiddleware({app});
    app.listen(4000,()=>{
      console.log("console.log(`🚀 Server ready at ${url}`);")
    })
  }
  try {
    await mongoose.connect(
      'mongodb://admin:gogogaga@it2810-30.idi.ntnu.no:27017/atlas?directConnection=true&serverSelectionTimeoutMS=2000&authSource=admin&appName=mongosh+2.3.2',
    );

    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};*/
