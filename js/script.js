// Inicialización de componentes de Semantic UI
$(document).ready(function() {
    // Inicializar menú desplegable
    $('.ui.dropdown').dropdown();
    
    // Inicializar checkboxes
    $('.ui.checkbox').checkbox();
    
    // Cerrar mensajes al hacer clic en la X
    $('.message .close').on('click', function() {
        $(this).closest('.message').transition('fade');
    });

    // Configuración del formulario
    $('.ui.form').form({
        fields: {
            nombre: 'empty',
            email: ['email', 'empty'],
            asunto: 'empty',
            mensaje: 'empty',
            terminos: 'checked'
        },
        onSuccess: function(event, fields) {
            event.preventDefault();
            $('.ui.form').addClass('loading');
            setTimeout(function() {
                $('.ui.form').removeClass('loading');
                $('#mensaje-exito').removeClass('hidden');
                $('.ui.form')[0].reset();
            }, 1500);
        }
    });

    // Botón de inicio
    $('#startDemo').on('click', function() {
        $('html, body').animate({
            scrollTop: $('#tarjetas').offset().top - 70
        }, 800);
    });
});

// Mostrar información al hacer clic en tarjetas
function mostrarInfo(tipo) {
    $('.ui.message').addClass('hidden');
    $('#info-' + tipo).removeClass('hidden').transition('jiggle');
}

// Ocultar información
function ocultarInfo() {
    $('.ui.message').addClass('hidden');
}
