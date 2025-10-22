class PetStoreAPI {

    constructor() {
        this.HOST = "https://petstore.swagger.io/v2";
        this.path = "/pet";
        this.headers = {
            "Content-Type": "application/json",
            "Accept": "application/json"
        };
    }

    // ✅ POST - Crear una nueva mascota
    postPets(payload) {
        const defaultPayload = {
            id: 0,
            category: {
                id: 11,
                name: "perros"
            },
            name: "doggie",
            photoUrls: ["string"],
            tags: [{ id: 0, name: "string" }],
            status: "available"
        };

        return cy
            .api({
                method: "POST",
                url: `${this.HOST}${this.path}`,
                headers: this.headers,
                body: payload || defaultPayload,
                failOnStatusCode: false,
            })
            .as("responsePostPets")
            .then((response) => {
                return response;
            });
    }

    // ✅ GET - Obtener mascota por ID
    getPets(petId) {
        cy.log("🔍 GET Pet: " + `${this.HOST}${this.path}/${petId}`);

        return cy
            .api({
                method: "GET",
                url: `${this.HOST}${this.path}/${petId}`,
                headers: this.headers,
                failOnStatusCode: false,
            })
            .as("responseGetPets")
            .then((response) => {
                return response;
            });
    }

    // ✅ PUT - Actualizar una mascota existente
    updatePets(payload) {
        const defaultPayload = {
            id: 0,
            category: {
                id: 11,
                name: "perros"
            },
            name: "doggie-updated",
            photoUrls: ["string"],
            tags: [{ id: 0, name: "string" }],
            status: "sold"
        };

        cy.log("✏️ PUT Pet: " + this.HOST + this.path);

        return cy
            .api({
                method: "PUT",
                url: `${this.HOST}${this.path}`,
                headers: this.headers,
                body: payload || defaultPayload,
                failOnStatusCode: false,
            })
            .as("responseUpdatePets")
            .then((response) => {
                return response;
            });
    }

    // ✅ DELETE - Eliminar mascota por ID
    deletePets(petId) {
        cy.log("🗑️ DELETE Pet: " + `${this.HOST}${this.path}/${petId}`);

        return cy
            .api({
                method: "DELETE",
                url: `${this.HOST}${this.path}/${petId}`,
                headers: this.headers,
                failOnStatusCode: false,
            })
            .as("responseDeletePets")
            .then((response) => {
                return response;
            });
    }
}

export default PetStoreAPI;
