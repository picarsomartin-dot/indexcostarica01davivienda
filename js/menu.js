let menuModal = `
<div class="navigation">
	
	<nav class="navigation__menu">
		<input type="checkbox" id="menu-toggle" class="navigation__menu-input">
		<div class="rectanguloMenu">
			<svg width="50" height="50" > 
				<rect width="50" height="50" fill="white" rx="5" ry="5"/>
			</svg>
		</div>
		<label for="menu-toggle" class="navigation__menu-label" onclick="dataLayer.push({'event': 'eventos22','EventoCategoria': '0.Menu','EventoTipo': 'Click','EventoEtiqueta': '0.1 Inicio '+window.location.pathname,'EventoLanding': 'Productos Moviles'});">
			<span class="navigation__label-bar navigation__label-bar1"></span>
			<span class="navigation__label-bar navigation__label-bar2"></span>
			<span class="navigation__label-bar navigation__label-bar3"></span>
		</label>
		
		<ul class="navigation__menu-list">
			<li class="navigation__list-item">
				<a href="../productos" class="navigation__item-anchor" onclick="dataLayer.push({'event': 'eventos22','EventoCategoria': '0.Menu','EventoTipo': 'Click','EventoEtiqueta': '0.1 Inicio '+window.location.pathname,'EventoLanding': 'Productos Moviles'});">
					Inicio
				</a>
			</li>

			<li class="navigation__list-item">
				<a href="./cuenta-movil" class="navigation__item-anchor" onclick="dataLayer.push({'event': 'eventos22','EventoCategoria': '0.Menu','EventoTipo': 'Click','EventoEtiqueta': '0.2 Cuenta Móvil '+window.location.pathname,'EventoLanding': 'Productos Moviles'});">
					Cuenta Móvil
				</a>
			</li>

			<li class="navigation__list-item">
				<a href="./credito-movil" class="navigation__item-anchor" onclick="dataLayer.push({'event': 'eventos22','EventoCategoria': '0.Menu','EventoTipo': 'Click','EventoEtiqueta': '0.3 Crédito Móvil '+window.location.pathname,'EventoLanding': 'Productos Moviles'});">
					Crédito Móvil
				</a>
			</li>

			<li class="navigation__list-item">
				<a href="./tarjeta-movil" class="navigation__item-anchor" onclick="dataLayer.push({'event': 'eventos22','EventoCategoria': '0.Menu','EventoTipo': 'Click','EventoEtiqueta': '0.4 Tarjeta Móvil '+window.location.pathname,'EventoLanding': 'Productos Moviles'});">
					Tarjeta Móvil
				</a>
			</li>

			<li class="navigation__list-item">
				<a href="./seguros" class="navigation__item-anchor" onclick="dataLayer.push({'event': 'eventos22','EventoCategoria': '0.Menu','EventoTipo': 'Click','EventoEtiqueta': '0.5 Seguros '+window.location.pathname,'EventoLanding': 'Productos Moviles'});">
					Seguros
				</a>
			</li>

			<li class="navigation__list-item">
				<a href="./deposito-plazo-fijo-digital" class="navigation__item-anchor" onclick="dataLayer.push({'event': 'eventos22','EventoCategoria': '0.Menu','EventoTipo': 'Click','EventoEtiqueta': '0.6 Depósito a Plazo Fijo Digital '+window.location.pathname,'EventoLanding': 'Productos Moviles'});">
					Depósito a Plazo Fijo Digital
				</a>
			</li>



			<a href="../funcionalidades" class="btn-change" onclick="sendtag(25)">
				<div class="box-change">
				<span>Todo lo que puede hacer</span>
				</div>
				<img class="img-change" src="../assets-productos/images/change-cel.png" alt="Todas las funcionalidades en Davivienda Móvil" width="80">
			</a>

			<a href="../funcionalidades" class="btn-change-mobile">
                <div class="box-change-mobile">
                <span>Todo lo que puede hacer</span>
                <img class="img-change-mobile" src="../assets-productos/images/change-cel.png" alt="Todas las funcionalidades en Davivienda Móvil" width="80">
                </div>
            </a>
			
			
			<div class="app-log text-center">
				<img src="../assets-productos/images/logo-menu.png" alt="Logo Davivienda El Salvador">
				<p>App Davivienda El Salvador</p>
			</div>
		</ul>

	</nav>
</div>
`


$(() => {
    $('#menu-modal-inject').append(menuModal)

    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        return;
    } else {
        $(".cuenta").attr('target', 'blank').attr('href', 'https://bienvenido.davivienda.cr/wps/portal/personasCR/nuevo/personas/abrir_productos_en_linea/!ut/p/z1/04_Sj9CPykssy0xPLMnMz0vMAfIjo8zi_TwsTQy9LYz8_IN83QwCQ13MjQx8HY0NTIz1w8EKjC0CTfy8nIx8g90sjQ0cfQ2CnR0t_Q393Y30o4jRb4ADOBoQpx-Pgij8xofrR4GV4PMBPgUGbuZQBXgsKcgNDY0wyPQEANt7nSI!/dz/d5/L2dBISEvZ0FBIS9nQSEh/');
        $(".tarjeta").attr('target', 'blank').attr('href', 'https://solicitesutarjeta.davivienda.cr/Apptividad.Ozono.WebApp/Home/IndexDeepLinkWithSSOT?pSSOT=9CE0EC2D-47E8-47DC-BB06-CA83E0DF5E6F&pModelId=DAVI_AUTO_ATENCION;;1');
        $(".credito").attr('target', 'blank').attr('href', 'https://bienvenido.davivienda.cr/wps/portal/personasCR/nuevo/personas/abrir_productos_en_linea/!ut/p/z1/04_Sj9CPykssy0xPLMnMz0vMAfIjo8zi_TwsTQy9LYz8_IN83QwCQ13MjQx8HY0NTIz1w8EKjC0CTfy8nIx8g90sjQ0cfQ2CnR0t_Q393Y30o4jRb4ADOBoQpx-Pgij8xofrR4GV4PMBPgUGbuZQBXgsKcgNDY0wyPQEANt7nSI!/dz/d5/L2dBISEvZ0FBIS9nQSEh/');
    }
})