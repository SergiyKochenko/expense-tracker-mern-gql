import { mergeTypeDefs } from "@graphql-tools/merge";

// Import type definitions
import userTypeDef from "./user.typeDef.js";
import transactionTypeDef from "./transaction.typeDef.js";

const mergedTypeDefs = mergeTypeDefs([userTypeDef, transactionTypeDef]);

export default mergedTypeDefs;

// Why Merge Type Definitions?

// 1. Modularity: It allows you to keep your schema organized and modular by separating different parts of the schema into different files. This makes it easier to manage and maintain as your application grows. 
// 2. Reusability: You can reuse type definitions across different parts of your application. For example, if you have a User type that is used in multiple places, you can define it once and import it wherever needed.
// 3. Collaboration: In a team environment, different developers can work on different parts of the schema without conflicts. Each developer can focus on their specific area of the schema, and then you can merge them together seamlessly.
// 4. Scalability: As your application evolves, you may need to add new types or modify existing ones. Merging type definitions allows you to easily integrate changes without having to refactor a monolithic schema file.
