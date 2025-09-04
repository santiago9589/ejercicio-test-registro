
describe('register ui', () => {
  const numero = Date.now();

  beforeEach(() => {
    
    cy.visit('https://ticketazo.com.ar/auth/registerUser')
  })

  it('Al ingresar a la pagina se muestra el titulo correctamente', () => {
    cy.contains('h1', 'Registrar Cuenta')
  })




  it('La contraseña si no es validad no deja registrarse', () => {
    cy.get('[data-cy="input-nombres"]').type('Charmander')
    cy.get('[data-cy="input-apellido"]').type('Vazques')
    cy.get('[data-cy="input-telefono"]').type('1157425323')
    cy.get('[data-cy="input-dni"]').type('96587845')
    cy.get('[data-cy="select-provincia"]').type('Buenos Aires{enter}');
    cy.get('[data-cy="select-localidad"]').type('12 de Octubre{enter}')


    //calendario 

    cy.get('[data-cy="input-fecha-nacimiento"]').within(() => {
    // Día
    cy.get('[data-type="day"]').clear().type('15');
  
    // Mes
    cy.get('[data-type="month"]').clear().type('08');
  
    // Año
    cy.get('[data-type="year"]').clear().type('1990');
    });

    cy.get('[data-cy="input-email"]').type('sadf@gmail.com')
    cy.get('[data-cy="input-confirmar-email"]').type('sadf@gmail.com')

    cy.get('[data-cy="input-password"]').type('123456') 
    cy.get('[data-cy="input-repetir-password"]').type('123456') 


    cy.get('[data-cy="btn-registrarse"]').click();
    cy.contains('La contraseña debe tener al menos 8 caracteres', { matchCase: false }).should('be.visible');
   

  })

  it('Si el usuario tiene un dni existente no deja registrarse', () => {
    cy.get('[data-cy="input-nombres"]').type('Juan')
    cy.get('[data-cy="input-apellido"]').type('Jose')
    cy.get('[data-cy="input-telefono"]').type('11574253453')
    cy.get('[data-cy="input-dni"]').type('96587845')
    cy.get('[data-cy="select-provincia"]').type('Buenos Aires{enter}');
    cy.get('[data-cy="select-localidad"]').type('12 de Octubre{enter}')


    //calendario 

    cy.get('[data-cy="input-fecha-nacimiento"]').within(() => {
    // Día
    cy.get('[data-type="day"]').clear().type('18');
  
    // Mes
    cy.get('[data-type="month"]').clear().type('09');
  
    // Año
    cy.get('[data-type="year"]').clear().type('1990');
    });

    cy.get('[data-cy="input-email"]').type('juju@gmail.com')
    cy.get('[data-cy="input-confirmar-email"]').type('juju@gmail.com')

    cy.get('[data-cy="input-password"]').type('Ma484848.') 
    cy.get('[data-cy="input-repetir-password"]').type('Ma484848.') 


    cy.get('[data-cy="btn-registrarse"]').click();
    cy.contains('Ya existe un usuario registrado con ese DNI');

  })

 
   it('Se puede hacer el registro correctamente', () => {
    cy.get('[data-cy="input-nombres"]').type('Charmander')
    cy.get('[data-cy="input-apellido"]').type('Vazques')
    cy.get('[data-cy="input-telefono"]').type('1157425323')
    cy.get('[data-cy="input-dni"]').type(numero)
    cy.get('[data-cy="select-provincia"]').type('Buenos Aires{enter}');
    cy.get('[data-cy="select-localidad"]').type('12 de Octubre{enter}')


    //calendario 

    cy.get('[data-cy="input-fecha-nacimiento"]').within(() => {
    // Día
    cy.get('[data-type="day"]').clear().type('15');
  
    // Mes
    cy.get('[data-type="month"]').clear().type('08');
  
    // Año
    cy.get('[data-type="year"]').clear().type('1990');
    });

    cy.get('[data-cy="input-email"]').type('sadf@gmail'+numero+'.com')
    cy.get('[data-cy="input-confirmar-email"]').type('sadf@gmail'+numero+'.com')

    cy.get('[data-cy="input-password"]').type('Ma484848.') 
    cy.get('[data-cy="input-repetir-password"]').type('Ma484848.') 


    cy.get('[data-cy="btn-registrarse"]').click();

  })
  
})


