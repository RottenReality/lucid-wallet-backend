import express, { Express } from 'express';
import { ApolloServer } from 'apollo-server-express';
import cors from 'cors';

const typeDefs = `
  type Query {
    hello: String
  }
`;
const resolvers = {
  Query: {
    hello: () => 'Hello from Lucid Wallet Backend!',
  },
};

async function startServer() {
  const app = express();
  
  app.use(cors());
  app.use(express.json());

  const server = new ApolloServer({ typeDefs, resolvers });
  
  await server.start();
  
  server.applyMiddleware({ 
    app: app as any, 
    path: '/graphql' 
  });

  const PORT = process.env.PORT || 4000;
  
  app.listen(PORT, () => {
    console.log(`Server ready at http://localhost:${PORT}${server.graphqlPath}`);
  });
}

startServer();