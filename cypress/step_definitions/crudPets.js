// ...existing code...
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import PetStoreAPI from "../services/petsApi.js";
let payload = {};
let response;
const petStoreAPI = new PetStoreAPI();

When("agrego una nueva mascota", () => {

    petStoreAPI.postPets().then((res) => {
        response = res;
        console.log("Response:", response);
  });
});

Then("la respuesta del servicio debe ser exitosa", () => {
    cy.get("@responsePostPets").then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("name", "doggie");
        expect(response.body).to.have.property("status", "available");
    });
});

Then("valido que la mascota se haya creado correctamente", () => {
    cy.get("@responsePostPets").then((response) => {
        expect(response.body).to.have.property("id");
        expect(response.body.name).to.eq("doggie");
    });
});


Given("existe una mascota creada previamente", () => {
    // Array of pet names and types for random selection
    const petNames = ["Rocky", "Luna", "Max", "Bella", "Charlie", "Lucy"];
    const petTypes = [
        { id: 1, name: "perros" },
        { id: 2, name: "gatos" },
        { id: 3, name: "aves" }
    ];

    // Generate random selections
    const randomName = petNames[Math.floor(Math.random() * petNames.length)];
    const randomType = petTypes[Math.floor(Math.random() * petTypes.length)];

    payload = {
        id: Math.floor(Math.random() * 10000) + 1,
        category: {
            id: randomType.id,
            name: randomType.name
        },
        name: randomName,
        photoUrls: ["https://example.com/pet-photo.jpg"],
        tags: [
            {
                id: 1,
                name: "friendly"
            },
            {
                id: 2,
                name: "vaccinated"
            }
        ],
        status: "available"
    };
    
    // Create pet and store its ID
    petStoreAPI.postPets(payload).then((response) => {
        mascotaId = response.body.id;
        cy.log(`Mascota creada: ${response.body.name} (ID: ${mascotaId})`);
    });
});

When("actualizo los datos de la mascota", () => {
    const updatedPayload = {
        id: mascotaId,
        name: "doggie_updated",
        status: "pending"
    };
    petStoreAPI.updatePets(updatedPayload);
});

When("consulto la mascota por su ID", () => {
    petStoreAPI.getPets(mascotaId);
    console.log("Consultando mascota con ID:", mascotaId);
});

When("elimino la mascota por su ID", () => {
    petStoreAPI.deletePets(mascotaId);
});

Then("valido que la mascota se haya actualizado correctamente", () => {
    cy.get("@responseUpdatePets").then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("name", "doggie_updated");
        expect(response.body).to.have.property("status", "pending");
    });
});


// ...existing code...

Then("valido que los datos de la mascota sean correctos", () => {
    cy.get("@responseGetPets").then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("id", mascotaId);
        expect(response.body).to.have.property("name", payload.name);
        expect(response.body).to.have.property("status", payload.status);
        expect(response.body).to.have.property("category")
            .that.deep.equals(payload.category);
        expect(response.body).to.have.property("tags")
            .that.deep.equals(payload.tags);
        expect(response.body).to.have.property("photoUrls")
            .that.deep.equals(payload.photoUrls);
    });
});

Then("valido que la mascota se haya eliminado correctamente", () => {
    cy.get("@responseDeletePets").then((response) => {
        expect(response.status).to.eq(200);
        // Verificación opcional: consultar que la mascota ya no existe
        petStoreAPI.getPets(mascotaId).then((getResponse) => {
            expect(getResponse.status).to.eq(404);
            expect(getResponse.body).to.have.property("message", "Pet not found");
        });
    });
});
// ...existing code...