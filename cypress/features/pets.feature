Feature: Creación de una Mascota a través de la Clase API

  
  @focus
  Scenario: Agregar diferentes mascotas con éxito
    When agrego una nueva mascota
    When el usuario recibe una respuesta del sistema "responsePostPets"
    Then valido que la mascota se haya creado correctamente
  
  @focus
  Scenario: Actualizar una mascota existente
    Given existe una mascota creada previamente
    When actualizo los datos de la mascota
    When el usuario recibe una respuesta del sistema "responseUpdatePets"
    Then valido que la mascota se haya actualizado correctamente
  @focus
  Scenario: Mostrar una mascota por ID
    Given existe una mascota creada previamente
    When consulto la mascota por su ID
    When el usuario recibe una respuesta del sistema "responseGetPets"
    Then valido que los datos de la mascota sean correctos
  @focus
  Scenario: Eliminar una mascota existente
    Given existe una mascota creada previamente
    When elimino la mascota por su ID
    When el usuario recibe una respuesta del sistema "responseDeletePets"
    Then valido que la mascota se haya eliminado correctamente