import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import PetStoreAPI from "../services/petsApi.js";
const petStore = new PetStoreAPI();
let payload = {};
let response;

When("el usuario recibe una respuesta del sistema {string}",  (alias) => {
  cy.get(`@${alias}`).should('exist');
  
});