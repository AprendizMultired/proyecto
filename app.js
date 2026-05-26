// ============ DATA ============
const ticketsData=[
  {id:'TK001',punto:'Soporte TI',falla:'Sin acceso al correo',estado:'Abierto',tecnico:'Carlos Garcia',fecha:'2026-05-24'},
  {id:'TK002',punto:'Infraestructura',falla:'Caida de red piso 3',estado:'En progreso',tecnico:'Maria Lopez',fecha:'2026-05-23'},
  {id:'TK003',punto:'Software',falla:'Licencia Office vencida',estado:'Resuelto',tecnico:'Juan Martinez',fecha:'2026-05-22'},
  {id:'TK004',punto:'Soporte TI',falla:'Error en app interna',estado:'Abierto',tecnico:'Ana Rodriguez',fecha:'2026-05-24'},
  {id:'TK005',punto:'Hardware',falla:'Monitor danado',estado:'En progreso',tecnico:'Pedro Sanchez',fecha:'2026-05-21'},
  {id:'TK006',punto:'Red',falla:'Internet lento',estado:'Resuelto',tecnico:'Luis Torres',fecha:'2026-05-20'}
];
const dashMetrics=[
  {label:'Pendientes',value:12,color:'#e63946',max:20},
  {label:'Resueltos',value:245,color:'#2ec4b6',max:300},
  {label:'Hoy',value:5,color:'#f77f00',max:15},
  {label:'Activos',value:87,color:'#4361ee',max:120}
];
const hubServices=[
  {id:1,nombre:'ManageEngine',desc:'Gestion de activos IT',color:'#4361ee'},
  {id:2,nombre:'BNET',desc:'Red corporativa',color:'#7209b7'},
  {id:3,nombre:'SIMS',desc:'Sistema academico',color:'#2ec4b6'},
  {id:4,nombre:'SIS',desc:'Servicios integrales',color:'#f77f00'},
  {id:5,nombre:'Traslados',desc:'Gestion de traslados',color:'#e63946'}
];
const serviceDet={
  ManageEngine:{desc:'Sistema de gestion de activos IT',features:['Inventario hardware','Licencias software','Reportes activos']},
  BNET:{desc:'Red corporativa integrada',features:['Acceso red','VPN','Conexion remota']},
  SIMS:{desc:'Sistema informacion academica',features:['Calificaciones','Horarios','Matriculacion']},
  SIS:{desc:'Sistema integral servicios',features:['Tramites','Solicitudes','Seguimiento']},
  Traslados:{desc:'Gestion traslados internos',features:['Solicitar traslado','Seguimiento','Historial']}
};

const chatMenu=[
  {label:'Soporte TI',value:'soporte'},
  {label:'Comercial',value:'comercial'},
  {label:'Auditoria',value:'auditoria'},
  {label:'Contabilidad',value:'contabilidad'},
  {label:'Talento Humano',value:'talento'},
  {label:'Otros Servicios',value:'otros'}
];
const flows={
  soporte:{greeting:'Soporte TI - Cual es tu problema?',options:[
    {label:'Problemas de acceso',value:'acceso'},
    {label:'Fallas en equipos',value:'equipos'},
    {label:'Problemas con Software',value:'software'},
    {label:'Red/Internet',value:'red'},
    {label:'Otra solicitud',value:'solicitudes'},
    {label:'Volver al menu principal',value:'back'}],
    acceso:{greeting:'Problemas de Acceso - Con que sistema?',options:[
      {label:'Correo Corporativo',value:'correo'},
      {label:'Sistema Interno ERP',value:'sistema'},
      {label:'Apps en la nube',value:'nube'},
      {label:'Otro sistema',value:'otro_acceso'},
      {label:'Atras',value:'back'}]},
    equipos:{greeting:'Fallas en Equipos - Que tipo?',options:[
      {label:'Pantalla o monitor danado',value:'monitor'},
      {label:'Teclado o raton fallando',value:'periphericos'},
      {label:'PC o laptop no enciende',value:'no_enciende'},
      {label:'Equipo muy lento',value:'rendimiento'},
      {label:'Atras',value:'back'}]},
    software:{greeting:'Problemas con Software - Cual?',options:[
      {label:'Licencia vencida',value:'licencia'},
      {label:'Error al ejecutar programa',value:'error_ejecucion'},
      {label:'Necesito instalar software',value:'instalar'},
      {label:'Solicitar actualizacion',value:'actualizacion'},
      {label:'Atras',value:'back'}]},
    red:{greeting:'Problemas de Red - Cuentame mas:',options:[
      {label:'Sin conexion a internet',value:'sin_conexion'},
      {label:'Internet muy lento',value:'lento'},
      {label:'VPN no conecta',value:'vpn'},
      {label:'Problema con WiFi',value:'wifi'},
      {label:'Atras',value:'back'}]}},
  comercial:{greeting:'Comercial - En que podemos ayudarte?',options:[
    {label:'Cotizaciones',value:'sub_cotizaciones'},
    {label:'Pedidos',value:'sub_pedidos'},
    {label:'Reportes de ventas',value:'sub_reportes'},
    {label:'Contactar un vendedor',value:'vendedor'},
    {label:'Volver al menu principal',value:'back'}],
    sub_cotizaciones:{greeting:'Cotizaciones - Selecciona una opcion:',options:[
      {label:'Solicitar nueva cotizacion',value:'cotizaciones'},
      {label:'Revisar estado de cotizacion',value:'estado_cotizacion'},
      {label:'Atras',value:'back'}]},
    sub_pedidos:{greeting:'Pedidos - Que deseas hacer?',options:[
      {label:'Realizar nuevo pedido',value:'nuevo_pedido'},
      {label:'Consultar estado de pedido',value:'pedidos'},
      {label:'Cancelar pedido',value:'cancelar_pedido'},
      {label:'Atras',value:'back'}]},
    sub_reportes:{greeting:'Reportes de Ventas - Que tipo?',options:[
      {label:'Reporte mensual',value:'reportes'},
      {label:'Reporte anual',value:'reporte_anual'},
      {label:'Reporte por producto',value:'reporte_producto'},
      {label:'Atras',value:'back'}]}},
  auditoria:{greeting:'Auditoria - Que necesitas?',options:[
    {label:'Solicitar auditoria',value:'sub_solicitar_auditoria'},
    {label:'Reportes de auditoria',value:'sub_reportes_auditoria'},
    {label:'Cumplimiento regulatorio',value:'sub_cumplimiento'},
    {label:'Volver al menu principal',value:'back'}],
    sub_solicitar_auditoria:{greeting:'Solicitar Auditoria - Que area?',options:[
      {label:'Auditoria financiera',value:'aud_financiera'},
      {label:'Auditoria de sistemas',value:'aud_sistemas'},
      {label:'Auditoria de procesos',value:'aud_procesos'},
      {label:'Atras',value:'back'}]},
    sub_reportes_auditoria:{greeting:'Reportes de Auditoria - Cual?',options:[
      {label:'Reporte mensual',value:'reportes_auditoria'},
      {label:'Reporte trimestral',value:'reporte_trim_aud'},
      {label:'Historial completo',value:'historial_aud'},
      {label:'Atras',value:'back'}]},
    sub_cumplimiento:{greeting:'Cumplimiento Regulatorio - Que necesitas?',options:[
      {label:'Verificar normativa vigente',value:'cumplimiento'},
      {label:'Certificaciones requeridas',value:'certificaciones'},
      {label:'Auditoria de cumplimiento',value:'aud_cumplimiento'},
      {label:'Atras',value:'back'}]}},
  contabilidad:{greeting:'Contabilidad - Necesitas ayuda con?',options:[
    {label:'Gastos y facturas',value:'sub_gastos'},
    {label:'Reportes financieros',value:'sub_reportes_fin'},
    {label:'Nomina y pagos',value:'sub_nomina'},
    {label:'Conciliaciones',value:'sub_conciliaciones'},
    {label:'Volver al menu principal',value:'back'}],
    sub_gastos:{greeting:'Gastos y Facturas - Que deseas?',options:[
      {label:'Registrar un gasto',value:'gastos'},
      {label:'Consultar facturas',value:'facturas'},
      {label:'Reporte de gastos',value:'reporte_gastos'},
      {label:'Atras',value:'back'}]},
    sub_reportes_fin:{greeting:'Reportes Financieros - Cual?',options:[
      {label:'Balance general',value:'balance'},
      {label:'Estado de resultados',value:'reportes_fin'},
      {label:'Flujo de caja',value:'flujo_caja'},
      {label:'Atras',value:'back'}]},
    sub_nomina:{greeting:'Nomina y Pagos - Que necesitas?',options:[
      {label:'Consultar recibo de nomina',value:'nomina'},
      {label:'Problema con pago',value:'problema_pago'},
      {label:'Historial de pagos',value:'historial_pago'},
      {label:'Atras',value:'back'}]},
    sub_conciliaciones:{greeting:'Conciliaciones - Que tipo?',options:[
      {label:'Conciliacion bancaria',value:'conciliaciones'},
      {label:'Conciliacion fiscal',value:'conciliacion_fiscal'},
      {label:'Conciliacion de cuentas',value:'conciliacion_ctas'},
      {label:'Atras',value:'back'}]}},
  talento:{greeting:'Talento Humano - En que podemos ayudarte?',options:[
    {label:'Vacaciones y permisos',value:'sub_vacaciones'},
    {label:'Documentacion laboral',value:'sub_constancia'},
    {label:'Capacitacion y desarrollo',value:'sub_capacitacion'},
    {label:'Consultas de contrato',value:'sub_contrato'},
    {label:'Volver al menu principal',value:'back'}],
    sub_vacaciones:{greeting:'Vacaciones y Permisos - Que necesitas?',options:[
      {label:'Solicitar vacaciones',value:'vacaciones'},
      {label:'Consultar dias disponibles',value:'dias_vacaciones'},
      {label:'Permiso personal',value:'permiso'},
      {label:'Atras',value:'back'}]},
    sub_constancia:{greeting:'Documentacion Laboral - Que documento?',options:[
      {label:'Constancia laboral',value:'constancia'},
      {label:'Carta de recomendacion',value:'recomendacion'},
      {label:'Comprobante de ingresos',value:'comprobante_ingresos'},
      {label:'Atras',value:'back'}]},
    sub_capacitacion:{greeting:'Capacitacion y Desarrollo - Opciones:',options:[
      {label:'Solicitar capacitacion',value:'capacitacion'},
      {label:'Cursos disponibles',value:'cursos'},
      {label:'Certificaciones',value:'certif_laboral'},
      {label:'Atras',value:'back'}]},
    sub_contrato:{greeting:'Consultas de Contrato - Que necesitas?',options:[
      {label:'Dudas sobre mi contrato',value:'contrato'},
      {label:'Renovacion contractual',value:'renovacion'},
      {label:'Prestaciones y beneficios',value:'prestaciones'},
      {label:'Atras',value:'back'}]}},
  otros:{greeting:'Otros Servicios - Cual es tu consulta?',options:[
    {label:'Instalaciones y mantenimiento',value:'sub_instalaciones'},
    {label:'Transporte corporativo',value:'sub_transporte'},
    {label:'Comedor y cafeteria',value:'sub_comedor'},
    {label:'Directorio de empleados',value:'sub_directorio'},
    {label:'Volver al menu principal',value:'back'}],
    sub_instalaciones:{greeting:'Instalaciones - Que necesitas?',options:[
      {label:'Reportar falla en instalaciones',value:'instalaciones'},
      {label:'Solicitar mantenimiento',value:'mantenimiento'},
      {label:'Reservar sala de juntas',value:'reserva_sala'},
      {label:'Atras',value:'back'}]},
    sub_transporte:{greeting:'Transporte Corporativo - Opciones:',options:[
      {label:'Solicitar transporte',value:'transporte'},
      {label:'Ruta y horarios',value:'rutas'},
      {label:'Reportar incidencia',value:'incidencia_transporte'},
      {label:'Atras',value:'back'}]},
    sub_comedor:{greeting:'Comedor y Cafeteria - Que deseas?',options:[
      {label:'Menu del dia',value:'comedor'},
      {label:'Sugerencia o queja',value:'sugerencia_comedor'},
      {label:'Solicitar evento especial',value:'evento_comedor'},
      {label:'Atras',value:'back'}]},
    sub_directorio:{greeting:'Directorio de Empleados - Que buscas?',options:[
      {label:'Buscar por nombre',value:'directorio'},
      {label:'Buscar por departamento',value:'directorio_depto'},
      {label:'Directorio completo',value:'directorio_full'},
      {label:'Atras',value:'back'}]}}
};
const respMap={
  correo:'Problema de Acceso a Correo\n\nTicket creado: ',sistema:'Acceso a Sistema ERP\n\nTicket: ',
  nube:'Apps en la Nube\n\nTicket: ',otro_acceso:'Otro Sistema\n\nTicket: ',
  monitor:'Problema con Monitor\n\nTicket: ',periphericos:'Teclado o Raton\n\nTicket: ',
  no_enciende:'EQUIPO NO ENCIENDE - Prioridad Alta\n\nTicket: ',rendimiento:'Equipo Lento\n\nTicket: ',
  licencia:'Licencia Vencida\n\nTicket: ',error_ejecucion:'Error al Ejecutar\n\nTicket: ',
  instalar:'Instalar Software\n\nTicket: ',actualizacion:'Actualizacion de Software\n\nTicket: ',
  sin_conexion:'Sin Conexion a Internet\n\nTicket: ',lento:'Internet Lento\n\nTicket: ',
  vpn:'VPN No Conecta\n\nTicket: ',wifi:'Problema con WiFi\n\nTicket: ',
  solicitudes:'Solicitud General de Soporte\n\nTicket: ',
  cotizaciones:'Nueva Cotizacion\n\nTicket: ',estado_cotizacion:'Consulta de Cotizacion\n\nTicket: ',
  nuevo_pedido:'Nuevo Pedido\n\nTicket: ',pedidos:'Estado de Pedido\n\nTicket: ',
  cancelar_pedido:'Cancelacion de Pedido\n\nTicket: ',
  reportes:'Reporte Mensual de Ventas\n\nTicket: ',reporte_anual:'Reporte Anual de Ventas\n\nTicket: ',
  reporte_producto:'Reporte por Producto\n\nTicket: ',vendedor:'Contactar Vendedor\n\nTicket: ',
  aud_financiera:'Auditoria Financiera\n\nTicket: ',aud_sistemas:'Auditoria de Sistemas\n\nTicket: ',
  aud_procesos:'Auditoria de Procesos\n\nTicket: ',
  reportes_auditoria:'Reporte Mensual de Auditoria\n\nTicket: ',reporte_trim_aud:'Reporte Trimestral\n\nTicket: ',
  historial_aud:'Historial de Auditoria\n\nTicket: ',
  cumplimiento:'Verificar Cumplimiento\n\nTicket: ',certificaciones:'Certificaciones Requeridas\n\nTicket: ',
  aud_cumplimiento:'Auditoria de Cumplimiento\n\nTicket: ',
  gastos:'Registro de Gasto\n\nTicket: ',facturas:'Consulta de Facturas\n\nTicket: ',
  reporte_gastos:'Reporte de Gastos\n\nTicket: ',
  balance:'Balance General\n\nTicket: ',reportes_fin:'Estado de Resultados\n\nTicket: ',
  flujo_caja:'Flujo de Caja\n\nTicket: ',
  nomina:'Consulta de Nomina\n\nTicket: ',problema_pago:'Problema con Pago\n\nTicket: ',
  historial_pago:'Historial de Pagos\n\nTicket: ',
  conciliaciones:'Conciliacion Bancaria\n\nTicket: ',conciliacion_fiscal:'Conciliacion Fiscal\n\nTicket: ',
  conciliacion_ctas:'Conciliacion de Cuentas\n\nTicket: ',
  vacaciones:'Solicitud de Vacaciones\n\nTicket: ',dias_vacaciones:'Consulta de Dias Disponibles\n\nTicket: ',
  permiso:'Solicitud de Permiso\n\nTicket: ',
  constancia:'Constancia Laboral\n\nTicket: ',recomendacion:'Carta de Recomendacion\n\nTicket: ',
  comprobante_ingresos:'Comprobante de Ingresos\n\nTicket: ',
  capacitacion:'Solicitud de Capacitacion\n\nTicket: ',cursos:'Consulta de Cursos\n\nTicket: ',
  certif_laboral:'Certificacion Laboral\n\nTicket: ',
  contrato:'Consulta de Contrato\n\nTicket: ',renovacion:'Renovacion Contractual\n\nTicket: ',
  prestaciones:'Prestaciones y Beneficios\n\nTicket: ',
  instalaciones:'Falla en Instalaciones\n\nTicket: ',mantenimiento:'Solicitud de Mantenimiento\n\nTicket: ',
  reserva_sala:'Reserva de Sala\n\nTicket: ',
  transporte:'Solicitar Transporte\n\nTicket: ',rutas:'Rutas y Horarios\n\nTicket: ',
  incidencia_transporte:'Incidencia de Transporte\n\nTicket: ',
  comedor:'Menu del Dia\n\nTicket: ',sugerencia_comedor:'Sugerencia de Comedor\n\nTicket: ',
  evento_comedor:'Evento Especial\n\nTicket: ',
  directorio:'Busqueda en Directorio\n\nTicket: ',directorio_depto:'Directorio por Departamento\n\nTicket: ',
  directorio_full:'Directorio Completo\n\nTicket: '
};
const modules=[
  {id:'dashboard',label:'Dashboard',icon:'\u25A0',href:'/dashboard'},
  {id:'soporte',label:'Soporte',icon:'\u25B6',href:'/tickets'},
  {id:'operaciones',label:'Operaciones',icon:'\u25C6',href:'/hub'},
  {id:'chatbot',label:'ChatBot',icon:'\u25CB',href:'/chatbot'}
];

// ============ STATE ============
const deptos=[
  {label:'Soporte TI',value:'soporte'},
  {label:'Comercial',value:'comercial'},
  {label:'Auditoria',value:'auditoria'},
  {label:'Contabilidad',value:'contabilidad'},
  {label:'Talento Humano',value:'talento'},
  {label:'Otros',value:'otros'}
];
let state={
  loggedIn:false,user:null,tickets:[...ticketsData],
  search:'',filter:'Todos',editId:null,
  msgs:[],menu:'main',history:['main'],loading:false,recording:false,ticket:null,
  chatName:'',chatDept:'',chatPhase:'idle'
};

// ============ HELPERS ============
const $=id=>document.getElementById(id);
const badgeCls=s=>s==='Abierto'?'badge badge-open':s==='En progreso'?'badge badge-progress':'badge badge-done';
const genId=()=>'TK'+String(1000+Math.floor(Math.random()*9000));
const fmtTime=d=>new Date(d).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'});

// ============ SIDEBAR ============
function renderSidebar(active){
  $('sidebar-nav').innerHTML=modules.map(m=>
    `<a class="${m.id===active?'active':''}" onclick="navigate('${m.href}')"><span style="opacity:0.6">${m.icon}</span><span>${m.label}</span></a>`
  ).join('');
}
function closeSidebar(){$('sidebar').classList.remove('open');$('sidebar-overlay').style.display='none'}
function toggleSidebar(){
  const s=$('sidebar'),o=$('sidebar-overlay');
  if(s.classList.contains('open')){closeSidebar()}
  else{s.classList.add('open');o.style.display='block'}
}

// ============ ROUTING ============
function navigate(p){window.location.hash='#'+p}
function handleRoute(){
  const h=window.location.hash||'#/',p=h.slice(1)||'/';
  if(!state.loggedIn&&p!=='/'){navigate('/');return}
  if(state.loggedIn&&p==='/'){navigate('/dashboard');return}
  if(p==='/')return;
  const am={'/dashboard':'dashboard','/tickets':'soporte','/hub':'operaciones','/chatbot':'chatbot'};
  renderSidebar(am[p]||'dashboard');
  const tits={'/dashboard':['Dashboard','Resumen general del sistema'],'/tickets':['Tickets','Gestion de solicitudes de soporte'],'/hub':['Hub Central','Sistemas empresariales integrados'],'/chatbot':['ChatBot','Asistente virtual corporativo']};
  const[t,s]=tits[p]||['',''];
  $('header-title').textContent=t;$('header-subtitle').textContent=s;
  const m=$('main-content');
  if(p==='/dashboard')renderDash(m);
  else if(p==='/tickets')renderTickets(m);
  else if(p==='/hub')renderHub(m);
  else if(p==='/chatbot')renderChat(m);
}

// ============ LOGIN ============
$('login-form').addEventListener('submit',function(e){
  e.preventDefault();
  const email=$('login-email').value,pw=$('login-password').value;
  const btn=$('login-btn'),txt=$('login-btn-text');
  btn.disabled=true;txt.textContent='Ingresando...';
  setTimeout(()=>{
    if(email&&pw){
      state.loggedIn=true;state.user={email,name:email.split('@')[0],role:'Administrador'};
      $('page-login').classList.remove('active');$('page-login').classList.add('hidden');
      $('app-layout').classList.remove('hidden');
      $('user-name').textContent=state.user.name;$('user-role').textContent=state.user.role;
      $('user-avatar').textContent=state.user.name.charAt(0).toUpperCase();
      navigate('/dashboard');
    }
    btn.disabled=false;txt.textContent='Ingresar';
  },800);
});
function logout(){
  state.loggedIn=false;state.user=null;state.tickets=[...ticketsData];
  state.msgs=[];state.menu='main';state.history=['main'];state.loading=false;state.recording=false;state.ticket=null;state.editId=null;
  state.chatName='';state.chatDept='';state.chatPhase='idle';
  $('app-layout').classList.add('hidden');
  $('page-login').classList.remove('hidden');$('page-login').classList.add('active');
  window.location.hash='#/';
}

// ============ DASHBOARD ============
function renderDash(c){
  const recent=state.tickets.slice(0,5);
  c.innerHTML=`
    <div class="animate-fade">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;margin-bottom:24px">
        ${dashMetrics.map(m=>`
          <div class="metric-card shadow-sm">
            <div class="label">${m.label}</div>
            <div class="value">${m.value}</div>
            <div class="bar-wrap"><div class="bar-fill" style="width:${(m.value/m.max)*100}%;background:${m.color}"></div></div>
          </div>
        `).join('')}
      </div>
      <div style="display:grid;grid-template-columns:1fr;gap:16px;margin-bottom:24px">
        <div class="bg-white rounded-lg p-5 shadow-sm">
          <div style="font-size:13px;font-weight:600;color:#6b7280;margin-bottom:16px">Tickets por Estado</div>
          <div class="chart-bar-group">
            ${[
              {label:'Abiertos',value:state.tickets.filter(t=>t.estado==='Abierto').length,color:'#e63946',total:state.tickets.length},
              {label:'En Progreso',value:state.tickets.filter(t=>t.estado==='En progreso').length,color:'#f77f00',total:state.tickets.length},
              {label:'Resueltos',value:state.tickets.filter(t=>t.estado==='Resuelto').length,color:'#2ec4b6',total:state.tickets.length}
            ].map(b=>`
              <div class="chart-bar-row">
                <div class="chart-bar-label">${b.label}</div>
                <div class="chart-bar-track"><div class="chart-bar-fill" style="width:${b.total?Math.round(b.value/b.total*100):0}%;background:${b.color}">${b.value}</div></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      <div class="bg-white rounded-lg shadow-sm overflow-hidden">
        <div style="padding:16px 20px;border-bottom:1px solid #e5e7eb">
          <div class="flex justify-between items-center">
            <div><div style="font-size:14px;font-weight:600;color:#1a1a2e">Tickets Recientes</div><div style="font-size:12px;color:#6b7280;margin-top:2px">Ultimos 5 registros</div></div>
            <button onclick="navigate('/tickets')" style="padding:6px 14px;background:#4361ee;color:#fff;border:none;border-radius:6px;font-size:12px;font-weight:500">Ver Todos</button>
          </div>
        </div>
        <div style="overflow-x:auto">
          <table><thead><tr><th>ID</th><th>Punto</th><th>Falla</th><th>Estado</th><th>Tecnico</th><th>Fecha</th></tr></thead>
          <tbody>${recent.map(t=>`<tr><td><span class="badge badge-id">${t.id}</span></td><td>${t.punto}</td><td>${t.falla}</td><td><span class="${badgeCls(t.estado)}">${t.estado}</span></td><td>${t.tecnico}</td><td class="text-muted">${t.fecha}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
    </div>`;
}

// ============ TICKETS ============
function renderTickets(c){
  const f=state.tickets.filter(t=>{
    const ms=t.id.toLowerCase().includes(state.search.toLowerCase())||t.falla.toLowerCase().includes(state.search.toLowerCase());
    return ms&&(state.filter==='Todos'||t.estado===state.filter);
  });
  c.innerHTML=`
    <div class="animate-fade">
      <div class="bg-white rounded-lg shadow-sm p-4" style="margin-bottom:16px">
        <div class="flex items-center gap-3" style="flex-wrap:wrap">
          <div style="position:relative;flex:1;min-width:180px">
            <svg style="position:absolute;left:12px;top:11px;width:16px;height:16px;color:#9ca3af" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            <input type="text" id="ts" placeholder="Buscar por ID o falla..." value="${state.search}" style="padding-left:36px;font-size:13px"/>
          </div>
          <select id="tf" style="width:auto;flex-shrink:0;font-size:13px">${['Todos','Abierto','En progreso','Resuelto'].map(s=>`<option value="${s}"${s===state.filter?' selected':''}>${s}</option>`).join('')}</select>
          <span class="text-muted text-sm" style="white-space:nowrap">${f.length} tickets</span>
        </div>
      </div>
      <div class="bg-white rounded-lg shadow-sm overflow-hidden">
        <div style="overflow-x:auto">
          <table><thead><tr><th>ID</th><th>Punto</th><th>Falla</th><th>Estado</th><th>Tecnico</th><th>Fecha</th><th></th></tr></thead>
          <tbody>${f.map(t=>`<tr>
            <td><span class="badge badge-id">${t.id}</span></td>
            <td>${t.punto}</td><td>${t.falla}</td>
            <td>${state.editId===t.id
              ?`<select style="padding:3px 6px;font-size:12px;width:110px" id="se-${t.id}" onchange="changeStatus('${t.id}',this.value)" onblur="endEdit()" autofocus>
                  <option${t.estado==='Abierto'?' selected':''}>Abierto</option>
                  <option${t.estado==='En progreso'?' selected':''}>En progreso</option>
                  <option${t.estado==='Resuelto'?' selected':''}>Resuelto</option>
                </select>`
              :`<span class="${badgeCls(t.estado)} cursor-pointer" onclick="startEdit('${t.id}')">${t.estado}</span>`}
            </td>
            <td>${t.tecnico}</td><td class="text-muted">${t.fecha}</td>
            <td><div class="flex gap-2" style="gap:6px">
              <button style="padding:6px;border:none;background:none;cursor:pointer;color:#6b7280;border-radius:4px;" onclick="alert('Editar ${t.id}')">
                <svg style="width:14px;height:14px" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
              </button>
              <button style="padding:6px;border:none;background:none;cursor:pointer;color:#e63946;border-radius:4px;" onclick="delTicket('${t.id}')">
                <svg style="width:14px;height:14px" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
              </button>
            </div></td>
          </tr>`).join('')}</tbody></table>
        </div>
        ${f.length===0?'<div style="padding:40px;text-align:center"><p class="text-muted">No hay tickets que coincidan</p></div>':''}
      </div>
    </div>`;
  $('ts').addEventListener('input',function(){state.search=this.value;renderTickets($('main-content'))});
  $('tf').addEventListener('change',function(){state.filter=this.value;renderTickets($('main-content'))});
}
function startEdit(id){state.editId=id;renderTickets($('main-content'));setTimeout(()=>{const e=$('se-'+id);if(e)e.focus()},0)}
function endEdit(){state.editId=null;renderTickets($('main-content'))}
function changeStatus(id,s){state.tickets=state.tickets.map(t=>t.id===id?{...t,estado:s}:t);state.editId=null;renderTickets($('main-content'))}
function delTicket(id){state.tickets=state.tickets.filter(t=>t.id!==id);renderTickets($('main-content'))}

// ============ HUB ============
function renderHub(c){
  c.innerHTML=`
    <div class="animate-fade">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px">
        ${hubServices.map(s=>`
          <div onclick="openModal(${s.id})" class="hub-card shadow-sm" style="background:${s.color}">
            <div class="accent"></div>
            <h3>${s.nombre}</h3>
            <p>${s.desc}</p>
            <button class="hub-btn">Acceder</button>
          </div>
        `).join('')}
      </div>
      <div id="modal-c"></div>
    </div>`;
}
function openModal(id){
  const s=hubServices.find(x=>x.id===id);if(!s)return;
  const d=serviceDet[s.nombre]||{};
  $('modal-c').innerHTML=`
    <div class="modal-backdrop" onclick="if(event.target===this)closeModal()">
      <div class="modal-content">
        <div class="modal-header" style="background:${s.color}">
          <h2>${s.nombre}</h2>
          <button onclick="closeModal()" style="padding:4px;border:none;background:transparent;cursor:pointer;color:#fff;border-radius:4px">
            <svg style="width:18px;height:18px" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body">
          <p>${d.desc||''}</p>
          <div style="font-size:13px;font-weight:600;color:#374151;margin-bottom:8px">Caracteristicas:</div>
          <ul class="modal-features">${(d.features||[]).map(f=>`<li style="--dot-color:${s.color}"><span style="width:6px;height:6px;background:${s.color};border-radius:50%;flex-shrink:0"></span>${f}</li>`).join('')}</ul>
          <div class="modal-status" style="background:#e0f7f5;color:#2ec4b6">Sistema operativo</div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <button style="width:100%;background:${s.color};color:#fff;font-weight:600;border:none;padding:10px 0;border-radius:8px;cursor:pointer">Acceder al Sistema</button>
            <button onclick="closeModal()" style="width:100%;border:1px solid #d1d5db;color:#374151;font-weight:500;padding:10px 0;border-radius:8px;background:#fff;cursor:pointer">Cerrar</button>
          </div>
        </div>
      </div>
    </div>`;
}
function closeModal(){$('modal-c').innerHTML=''}

// ============ CHAT ============
function initChat(){
  state.msgs=[{id:1,text:'Hola! Soy tu asistente virtual corporativo.\n\nPara poder ayudarte, primero necesito que me indiques tu nombre.',sender:'bot',ts:new Date(),type:'text'}];
  state.menu='main';state.history=['main'];state.loading=false;state.recording=false;state.ticket=null;
  state.chatName='';state.chatDept='';state.chatPhase='ask_name';
  renderMsgs();updateGuide();
}
function renderChat(c){
  const currentMenuName=state.menu==='main'?null:getFlow()?.greeting?.split('-')[0]?.trim()||'ChatBot';
  c.innerHTML=`
    <div class="flex" style="height:100%;gap:16px;padding:0">
      <div class="chat-main">
        <div class="chat-container">
          <div class="chat-head">
            <div class="dot"></div>
            <div><h2>ChatBot Corporativo</h2><p>En linea - Respuesta rapida</p></div>
          </div>
          <div id="cm" class="chat-msgs"></div>
          <div class="chat-input-wrap">
            <div id="ri" class="chat-recording">
              <div class="flex items-center gap-2"><div class="pulse"></div><span>Grabando audio...</span></div>
              <button onclick="toggleRec()" style="background:none;border:none;color:#e63946;cursor:pointer;font-size:12px">Detener</button>
            </div>
            <div class="chat-input-row">
              <button id="mb" onclick="toggleRec()" style="padding:10px;border-radius:50%;border:1px solid #d1d5db;cursor:pointer;background:#fff;color:#6b7280;flex-shrink:0;display:flex;align-items:center" title="Grabar audio">
                <svg style="width:16px;height:16px" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/></svg>
              </button>
              <input id="ci" type="text" placeholder="Escribe un mensaje..." style="border-radius:999px;font-size:13px" onkeypress="if(event.key==='Enter')sendMsg()"/>
              <button onclick="sendMsg()" style="padding:10px;background:#4361ee;color:#fff;border:none;border-radius:50%;cursor:pointer;flex-shrink:0;display:flex;align-items:center" title="Enviar">
                <svg style="width:16px;height:16px" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19V5m0 0l-7 7m7-7l7 7"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="guide-panel">
        <div class="guide-head">
          <h3>Guia de uso</h3>
          <p>Asistente virtual corporativo</p>
        </div>
        <div class="guide-body">
          ${state.chatName?`<div class="guide-section"><div class="gs-title">Usuario</div><div style="font-size:13px;font-weight:500;color:#1a1a2e">${state.chatName}</div><div style="font-size:11px;color:#6b7280">${state.chatDept||'—'}</div></div>`:''}
          <div class="guide-section">
            <div class="gs-title">Seccion actual</div>
            <div id="guide-current" style="font-size:13px;font-weight:500;color:#1a1a2e;margin-bottom:4px">${currentMenuName||'Menu Principal'}</div>
            <div style="font-size:11px;color:#6b7280">${state.chatPhase==='ask_name'?'Escribe tu nombre':
              state.chatPhase==='ask_dept'?'Selecciona tu departamento':
              state.menu==='main'?'Selecciona una categoria':'Navegando subcategorias'}</div>
          </div>
          <div class="guide-section" id="guide-cats-wrap" style="${state.chatPhase==='menu'||state.chatPhase==='idle'?'':'display:none'}">
            <div class="gs-title">Categorias</div>
            <div id="guide-cats">${chatMenu.map((m,i)=>`<div class="guide-cat${state.menu==='main'?' active':''}" onclick="chatOpt('${m.value}','${m.label}')"><span class="gdot" style="background:${['#4361ee','#7209b7','#2ec4b6','#f77f00','#e63946','#1a1a2e'][i]}"></span>${m.label}</div>`).join('')}</div>
          </div>
          <div class="guide-section">
            <div class="gs-title">Consejos</div>
            <div class="guide-tip"><strong>Escribe</strong> tu consulta directamente o <strong>selecciona</strong> una opcion del menu</div>
            <div class="guide-tip">Usa <strong>palabras clave</strong> como "ticket" o "estado" para consultar tu solicitud</div>
            <div class="guide-tip">Presiona el <strong>microfono</strong> para grabar un mensaje de voz</div>
          </div>
          <div class="guide-section">
            <button class="guide-back" onclick="initChat()" style="${state.menu!=='main'?'':'display:none'}">Volver al inicio</button>
          </div>
        </div>
      </div>
    </div>`;
  if(state.msgs.length===0)initChat();else renderMsgs();
}
function updateGuide(){
  const gc=$('guide-current');if(!gc)return;
  const cats=$('guide-cats');if(!cats)return;
  const name=state.menu==='main'?'Menu Principal':getFlow()?.greeting?.split('-')[0]?.trim()||'Submenu';
  gc.textContent=name;
  if(cats){
    cats.innerHTML=chatMenu.map((m,i)=>`<div class="guide-cat${state.menu==='main'?' active':''}" onclick="chatOpt('${m.value}','${m.label}')"><span class="gdot" style="background:${['#4361ee','#7209b7','#2ec4b6','#f77f00','#e63946','#1a1a2e'][i]}"></span>${m.label}</div>`);
  }
  const backBtn=document.querySelector('.guide-back');
  if(backBtn)backBtn.style.display=state.menu!=='main'?'block':'none';
}
function renderMsgs(){
  const c=$('cm');if(!c)return;
  c.innerHTML=state.msgs.map(m=>{
    const u=m.sender==='user';
    let opts='';
    if(m.type==='options'&&m.options){
      opts=`<div style="margin-top:6px">${m.options.map(o=>`<button class="opt-btn" onclick='chatOpt("${o.value}","${o.label.replace(/"/g,'&quot;')}")'>${o.label}</button>`).join('')}</div>`;
    }
    return `<div class="chat-row ${u?'right':'left'}"><div class="chat-bubble ${u?'right':'left'}"><p style="white-space:pre-wrap">${m.text}</p>${opts}<div class="chat-time">${fmtTime(m.ts)}</div></div></div>`;
  }).join('');
  if(state.loading){
    c.innerHTML+=`<div class="chat-row left"><div class="chat-bubble left"><div class="typing"><span></span><span></span><span></span></div></div></div>`;
  }
  c.scrollTop=c.scrollHeight;
  updateGuide();
}
function addMsg(m){state.msgs.push(m);renderMsgs()}
function getFlow(){
  if(state.menu==='main')return null;
  const p=state.history.slice(1);let c=flows;
  for(const l of p){if(c[l])c=c[l];else return null}
  return c;
}
function hasSub(v){
  if(state.menu==='main')return!!flows[v];
  const d=getFlow();if(!d||!d[v])return false;
  const n=d[v];return n&&n.greeting&&n.options;
}
function chatOpt(v,l){
  if(v==='back'){chatBack();return}
  addMsg({id:state.msgs.length+1,text:l,sender:'user',ts:new Date(),type:'text'});

  if(state.chatPhase==='ask_dept'){
    state.chatDept=l;
    state.chatPhase='menu';
    state.loading=true;renderMsgs();
    setTimeout(()=>{
      addMsg({id:state.msgs.length+1,text:'Mucho gusto, '+state.chatName+' de '+state.chatDept+'! Bienvenido al centro de soporte.\n\nSelecciona una opcion para comenzar:',sender:'bot',ts:new Date(),type:'options',options:chatMenu});
      state.loading=false;renderMsgs();updateGuide();
    },600);
    return;
  }

  state.loading=true;renderMsgs();
  const sub=hasSub(v);
  setTimeout(()=>{
    if(sub){
      const h=[...state.history,v];state.history=h;state.menu=v;
      let d=flows[v];for(let i=1;i<h.length-1;i++)d=d[h[i]];
      addMsg({id:state.msgs.length+1,text:d.greeting,sender:'bot',ts:new Date(),type:'options',options:d.options});
    }else{
      const id=genId();state.ticket=id;
      const r=respMap[v]?respMap[v]+id+'\n\nUn especialista se contactara pronto.':'Solicitud Registrada\n\nTicket: '+id+'\n\nUn especialista se contactara pronto.';
      addMsg({id:state.msgs.length+1,text:r,sender:'bot',ts:new Date(),type:'text'});
    }
    state.loading=false;renderMsgs();
  },600);
}
function chatBack(){
  if(state.history.length<=1)return;
  const h=state.history.slice(0,-1),prev=h[h.length-1];
  state.history=h;state.menu=prev;
  addMsg({id:state.msgs.length+1,text:'Volver',sender:'user',ts:new Date(),type:'text'});
  setTimeout(()=>{
    let t='',o=[];
    if(prev==='main'){t='Elige una opcion:';o=chatMenu}
    else{const d=getFlow();if(d){t=d.greeting;o=d.options}}
    addMsg({id:state.msgs.length+1,text:t,sender:'bot',ts:new Date(),type:'options',options:o});
  },400);
}
function askDept(){
  state.chatPhase='ask_dept';
  addMsg({id:state.msgs.length+1,text:'Gracias, '+state.chatName+'! Ahora selecciona tu departamento:',sender:'bot',ts:new Date(),type:'options',options:deptos});
  renderMsgs();updateGuide();
}
function sendMsg(){
  const i=$('ci'),t=i.value.trim();if(!t)return;
  addMsg({id:state.msgs.length+1,text:t,sender:'user',ts:new Date(),type:'text'});
  i.value='';state.loading=true;renderMsgs();
  setTimeout(()=>{
    if(state.chatPhase==='ask_name'){
      state.chatName=t;
      state.loading=false;renderMsgs();
      askDept();
      return;
    }
    const l=t.toLowerCase();let r='';
    if(l.includes('ticket')||l.includes('estado'))r='Ultimo ticket: '+(state.ticket||genId())+'\nEstado: En revision - Estimado 24-48 hs';
    else if(l.includes('gracias')||l.includes('listo'))r='De nada! Hay algo mas en que pueda ayudarte?';
    else if(l.includes('adios')||l.includes('chao'))r='Hasta luego! Que tengas un excelente dia.';
    else r='Registrado.\nTicket: '+genId()+'\nTe contactaremos pronto.';
    addMsg({id:state.msgs.length+1,text:r,sender:'bot',ts:new Date(),type:'text'});state.loading=false;renderMsgs();
  },800);
}
function toggleRec(){
  state.recording=!state.recording;
  const b=$('mb'),r=$('ri');
  if(state.recording){
    b.style.background='#fee2e2';b.style.color='#e63946';r.style.display='flex';
  }else{
    b.style.background='#fff';b.style.color='#6b7280';r.style.display='none';
    setTimeout(()=>{
      addMsg({id:state.msgs.length+1,text:'Transcripcion: "Necesito soporte tecnico"',sender:'user',ts:new Date(),type:'text'});
      state.loading=true;renderMsgs();
      setTimeout(()=>{addMsg({id:state.msgs.length+1,text:'Entendido. Con que podemos ayudarte?',sender:'bot',ts:new Date(),type:'text'});state.loading=false;renderMsgs()},1000);
    },3000);
  }
}

// ============ INIT ============
window.addEventListener('hashchange',handleRoute);
function init(){
  if(state.loggedIn){
    $('page-login').classList.remove('active');$('page-login').classList.add('hidden');
    $('app-layout').classList.remove('hidden');
    $('user-name').textContent=state.user.name;$('user-role').textContent=state.user.role;
    $('user-avatar').textContent=state.user.name.charAt(0).toUpperCase();
  }
  let initHash=false;
  if(!window.location.hash){window.location.hash=state.loggedIn?'#/dashboard':'#/';initHash=true}
  if(!initHash)handleRoute();
}
init();
