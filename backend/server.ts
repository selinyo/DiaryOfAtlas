import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import mongoose from 'mongoose';
import { typeDefs, resolvers } from './schemas/typeDefsAndResolvers';

const startServer = async () => {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  try {
    await mongoose.connect(
      'mongodb://admin:gogogaga@it2810-30.idi.ntnu.no:27017/admin?directConnection=true&serverSelectionTimeoutMS=2000&authSource=admin&appName=mongosh+2.3.2',
    );
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });

  console.log(`🚀 Server ready at ${url}`);
};

startServer();
