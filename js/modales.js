///////////////////////
// MODALES PRODUCTOS 
//////////////////////

// MODAL USUARIO DIGITAL
 

// MODAL CLIENTE

const openModalCliente = document.querySelector('.btnmodalCliente');
const openModalCelCliente = document.querySelector('.btnmodalCelCliente');
const modalCliente = document.querySelector('.modalCliente');
const modalClienteIframe = document.querySelector('.modalCliente iframe');
const closeModalCliente = document.querySelector('.cerrarModalCliente');




////// NO CLIENTE

const openModalNoCliente = document.querySelector('.btnmodalNoCliente');
const openModalCelNoCliente = document.querySelector('.btnmodalCelNoCliente');
const modalNoCliente = document.querySelector('.modalNoCliente');
const modalNoClienteIframe = document.querySelector('.modalNoCliente iframe');
const closeModalNoCliente = document.querySelector('.cerrarModalNoCliente');




let idUrlIndex="https://www.youtube.com/embed/5VX9tpCkARw?si=1p0HkDDVyIRKoRhT";
let idUrlAbrirProducto="https://www.youtube.com/embed/9uHMh1eMRdI?si=Bc_lnGvA9nLkMMYG";
let idUrlCliente = "https://www.youtube.com/embed/kE7CedPqjkI?si=x48rr98bGwMf1PgB";
let idUrlNoCliente = "https://www.youtube.com/embed/5VX9tpCkARw?si=_x2L6PS8QYdjoYS1";





////seguros verde
let openModalVerde = document.querySelector('.btnmodalVerde'); 
let openModalVerdeCel = document.querySelector('.btnmodalVerdeCel'); 
let modalVerde = document.querySelector('.modalVerde');
let closeModal = document.querySelector('.cerrarModalVerde');
////modal seguros acction
if(openModalVerde != null)
openModalVerde.addEventListener('click', (e)=>{
        e.preventDefault();      
        modalVerde.classList.add('modal--show');  
    });
if(openModalVerdeCel != null)    
openModalVerdeCel.addEventListener('click', (e)=>{
        e.preventDefault();      
        modalVerde.classList.add('modal--show');  
    });
if(closeModal != null)    
    closeModal.addEventListener('click', (e)=>{
        e.preventDefault(); 
        modalVerde.classList.remove('modal--show');
    });     
    
    ////seguros MUJER
let openModalMujer = document.querySelector('.btnmodalMujer'); 
let openModalMujerCel = document.querySelector('.btnmodalMujerCel'); 
let modalMujer = document.querySelector('.modalMujer');
let closeModalMujer = document.querySelector('.cerrarModalMujer');
////modal seguros acction
if(openModalMujer != null)    
openModalMujer.addEventListener('click', (e)=>{
        e.preventDefault();      
        modalMujer.classList.add('modal--show');  
    });
    if(openModalMujerCel != null)    
openModalMujerCel.addEventListener('click', (e)=>{
        e.preventDefault();      
        modalMujer.classList.add('modal--show');  
    });
if(closeModalMujer != null)    
    closeModalMujer.addEventListener('click', (e)=>{
        e.preventDefault(); 
        modalMujer.classList.remove('modal--show');
    });    

////seguros momentos
let openModalMom = document.querySelector('.btnmodalMom'); 
let openModalMomCel = document.querySelector('.btnmodalMomCel'); 
let modalMom = document.querySelector('.modalMom');
let closeModalMom = document.querySelector('.cerrarModalMom');
////modal seguros acction
if(openModalMom != null) 
openModalMom.addEventListener('click', (e)=>{
        e.preventDefault();      
        modalMom.classList.add('modal--show');  
    });
    if(openModalMomCel != null) 
openModalMomCel.addEventListener('click', (e)=>{
        e.preventDefault();      
        modalMom.classList.add('modal--show');  
    });
if(closeModalMom != null) 
    closeModalMom.addEventListener('click', (e)=>{
        e.preventDefault(); 
        modalMom.classList.remove('modal--show');
    });        
////seguros momentos
let openModalFull = document.querySelector('.btnmodalFull'); 
let openModalFullCel = document.querySelector('.btnmodalFullCel'); 
let modalFull = document.querySelector('.modalFull');
let closeModalFull = document.querySelector('.cerrarModalFull');
////modal seguros acction
if(openModalFull != null) 
openModalFull.addEventListener('click', (e)=>{
        e.preventDefault();        
        modalFull.classList.add('modal--show');  
    });
    if(openModalFullCel != null) 
openModalFullCel.addEventListener('click', (e)=>{
        e.preventDefault();        
        modalFull.classList.add('modal--show');  
    });
if(closeModalFull != null) 
    closeModalFull.addEventListener('click', (e)=>{
        e.preventDefault(); 
        modalFull.classList.remove('modal--show');
    });        
        



// INDEX




// MODAL CLIENTE

    openModalCliente.addEventListener('click', (e)=>{
        e.preventDefault();        
        modalClienteIframe.src = idUrlCliente;
        modalCliente.classList.add('modal--show');
    });

    openModalCelCliente.addEventListener('click', (e)=>{
        e.preventDefault();
        modalClienteIframe.src = idUrlCliente;
        modalCliente.classList.add('modal--show');
    });

    closeModalCliente.addEventListener('click', (e)=>{
        e.preventDefault();
        modalClienteIframe.src = "";
        modalCliente.classList.remove('modal--show');
    });



// MODAL NO CLIENTE

    openModalNoCliente.addEventListener('click', (e)=>{
        e.preventDefault();        
        modalNoClienteIframe.src = idUrlNoCliente;
        modalNoCliente.classList.add('modal--show');
    });

    openModalCelNoCliente.addEventListener('click', (e)=>{
        e.preventDefault();
        modalNoClienteIframe.src = idUrlNoCliente;
        modalNoCliente.classList.add('modal--show');
    });

    closeModalNoCliente.addEventListener('click', (e)=>{
        e.preventDefault();
        modalNoClienteIframe.src = "";
        modalNoCliente.classList.remove('modal--show');
    });