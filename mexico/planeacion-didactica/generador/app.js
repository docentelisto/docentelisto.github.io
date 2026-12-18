/* Generador de planeación didáctica NEM (Docente Listo, México). Funciona en el navegador, sin servidor ni IA: 0 $ por uso. */
(function () {
  'use strict';
  var CUR = window.DL_CUR, PROY = window.DL_PROY, CAMPOS = window.DL_CAMPOS, FUENTE = window.DL_FUENTE;
  var $ = function (s) { return document.querySelector(s); };
  var FASE = { '1': 3, '2': 3, '3': 4, '4': 4, '5': 5, '6': 5 };
  var NFASE = { 3: 'Fase 3 (1.º y 2.º de primaria)', 4: 'Fase 4 (3.º y 4.º de primaria)', 5: 'Fase 5 (5.º y 6.º de primaria)' };
  var MET_CAMPO = { LEN: 'pc', SPC: 'steam', ENS: 'abp', HYC: 'as' };
  var EJES = ['Inclusión', 'Pensamiento crítico', 'Interculturalidad crítica', 'Igualdad de género', 'Vida saludable', 'Apropiación de las culturas a través de la lectura y la escritura', 'Artes y experiencias estéticas'];
  // Metodologías sociocríticas y sus fases (Sugerencias metodológicas de la SEP; mismas que el formato libre).
  var MET = {
    pc: { n: 'Aprendizaje basado en proyectos comunitarios', f: [
      ['Fase 1. Planeación', 'Momento 1. Identificación · Momento 2. Recuperación · Momento 3. Planificación', 'Identificamos el problema de la comunidad, recuperamos lo que ya sabemos y acordamos la ruta de trabajo para llegar a {prod}.'],
      ['Fase 2. Acción', 'Momentos 4 a 8. Acercamiento · Comprensión y producción · Reconocimiento · Concreción · Integración', 'Buscamos información, hacemos los primeros borradores de {prod}, revisamos avances y dificultades con otro equipo y concretamos la versión final.'],
      ['Fase 3. Intervención', 'Momentos 9 a 11. Difusión · Consideraciones · Avances', 'Presentamos {prod} a la comunidad, recogemos opiniones y acordamos cómo dar seguimiento.']] },
    steam: { n: 'Aprendizaje basado en indagación (STEAM como enfoque)', f: [
      ['Fase 1. Introducción al tema', 'Uso de conocimientos previos · Identificación de la problemática', 'Presentamos la situación, recuperamos ideas previas y planteamos la pregunta general y las preguntas específicas.'],
      ['Fase 2. Diseño de investigación', 'Desarrollo de la indagación', 'Acordamos qué hacer con cada pregunta (quién, cómo, con qué) y realizamos la indagación registrando los datos.'],
      ['Fase 3. Organizar y estructurar las respuestas', 'A las preguntas específicas de indagación', 'Organizamos los datos en tablas o esquemas, los interpretamos y comparamos con nuestras ideas iniciales.'],
      ['Fase 4. Presentación de los resultados', 'Aplicación', 'Presentamos {prod} y proponemos acciones a partir de lo encontrado.'],
      ['Fase 5. Metacognición', '', 'Reflexionamos sobre lo que aprendimos, cómo lo aprendimos y qué haríamos distinto.']] },
    abp: { n: 'Aprendizaje basado en problemas (ABP)', f: [
      ['Momento 1. Presentemos', '', 'Presentamos la situación y platicamos qué sabemos y qué sentimos sobre ella.'],
      ['Momento 2. Recolectemos', '', 'Recogemos saberes de la familia, la comunidad y la escuela sobre el tema.'],
      ['Momento 3. Formulemos el problema', '', 'Definimos con claridad el problema y a quién afecta.'],
      ['Momento 4. Organicemos la experiencia', '', 'Trazamos la ruta: qué averiguar, cómo, con quién y en cuánto tiempo.'],
      ['Momento 5. Vivamos la experiencia', '', 'Indagamos y ponemos a prueba una posible solución; avanzamos en {prod}.'],
      ['Momento 6. Resultados y análisis', '', 'Revisamos el problema, los hallazgos y los acuerdos, y divulgamos {prod}.']] },
    as: { n: 'Aprendizaje servicio (AS)', f: [
      ['Etapa 1. Punto de partida', '', 'Detectamos una necesidad real de la escuela o la comunidad y nos sensibilizamos sobre ella.'],
      ['Etapa 2. Lo que sé y lo que quiero saber', '', 'Recabamos información y hacemos un diagnóstico de la necesidad con las personas implicadas.'],
      ['Etapa 3. Organicemos las actividades', '', 'Planificamos acciones, recursos, tiempos y responsables para {prod}.'],
      ['Etapa 4. Creatividad en marcha', '', 'Ponemos en marcha el servicio y damos seguimiento a lo que pasa.'],
      ['Etapa 5. Compartimos y evaluamos lo aprendido', '', 'Evaluamos lo aprendido y el servicio con quienes participaron, y nos autoevaluamos.']] }
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function gc(path, title) { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: location.host + '/mexico/generador/' + path, title: title, event: true }); } catch (e) {} }
  function grado() { return $('#g-grado').value; }
  function campo() { return $('#g-campo').value; }
  function lista() { return CUR[grado()][campo()]; }
  function proyDe() { var ids = lista().map(function (x) { return x[0]; }); return PROY.filter(function (p) { return ids.indexOf(p.cont) > -1 && (!p.grados || p.grados.indexOf(grado()) > -1); }); }

  function pintarProyectos() {
    var box = $('#g-proy'), ps = proyDe(), h = '';
    ps.forEach(function (p, i) {
      h += '<label class="g-reto"><input type="radio" name="proy" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + esc(p.t) + '</b><small>' + esc(p.sit) + '</small></span></label>';
    });
    h += '<label class="g-reto"><input type="radio" name="proy" value="propio"' + (ps.length ? '' : ' checked') + '><span><b>Mi propio proyecto</b><small>Escribe el nombre, la situación de tu comunidad y el producto; eliges el contenido y la metodología.</small></span></label>';
    box.innerHTML = h;
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('change', alCambiarProy); });
    alCambiarProy();
  }
  function proySel() { var v = (document.querySelector('input[name=proy]:checked') || {}).value; return v === 'propio' || v == null ? null : proyDe()[+v]; }
  function alCambiarProy() {
    var p = proySel();
    $('#g-propio').hidden = !!p;
    $('#g-met-fila').hidden = !!p;
    if (!p) $('#g-met').value = MET_CAMPO[campo()];
    pintarContenidos(p ? p.cont : null);
  }
  function pintarContenidos(pre) {
    var sel = $('#g-cont'), L = lista(); sel.innerHTML = '';
    L.forEach(function (x) { var o = document.createElement('option'); o.value = x[0]; o.textContent = x[1]; sel.appendChild(o); });
    if (pre) sel.value = pre;
    pintarPDA();
  }
  function contSel() { var id = $('#g-cont').value; return lista().filter(function (x) { return x[0] === id; })[0]; }
  function pintarPDA() {
    var c = contSel(), h = '', p = proySel(), kw = (p && p.cont === c[0] && p.kw) || [];
    var marca = c[2].map(function (t) { return !kw.length || kw.some(function (k) { return t.indexOf(k) > -1; }); });
    if (marca.indexOf(true) < 0) marca = marca.map(function () { return true; });
    c[2].forEach(function (t, i) { h += '<label class="g-chk"><input type="checkbox" name="pda" value="' + i + '"' + (marca[i] ? ' checked' : '') + '><span>' + esc(t) + '</span></label>'; });
    $('#g-pda').innerHTML = h; contar();
  }
  function contar() { $('#g-n-pda').textContent = document.querySelectorAll('input[name=pda]:checked').length; }
  function pintarEjes(pre) {
    $('#g-ejes').innerHTML = EJES.map(function (e) { return '<label class="g-chk"><input type="checkbox" name="eje" value="' + esc(e) + '"' + (pre.indexOf(e) > -1 ? ' checked' : '') + '><span>' + esc(e) + '</span></label>'; }).join('');
  }

  function generar(ev) {
    if (ev) ev.preventDefault();
    var g = grado(), f = FASE[g], cp = campo(), p = proySel(), c = contSel(), err = $('#g-error');
    var pdas = Array.prototype.map.call(document.querySelectorAll('input[name=pda]:checked'), function (i) { return c[2][+i.value]; });
    var titulo, sit, prod, preg, met, act, ses, rec, evid, inst;
    if (p) { titulo = p.t; sit = p.sit; prod = p.prod; preg = p.preg; met = p.met; act = p.act; ses = p.ses; rec = p.rec; evid = p.evid; inst = p.inst; }
    else {
      titulo = $('#g-titulo').value.trim(); sit = $('#g-sit').value.trim(); prod = $('#g-prod').value.trim();
      if (!titulo || !sit || !prod) { err.textContent = 'Con «Mi propio proyecto», escribe el nombre, la situación y el producto.'; err.hidden = false; $('#g-propio').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      met = $('#g-met').value; preg = '';
      var pr = prod.charAt(0).toLowerCase() + prod.slice(1).replace(/\.$/, '');
      act = MET[met].f.map(function (x) { return x[2].replace(/\{prod\}/g, pr); });
      ses = MET[met].f.map(function () { return 1; });
      rec = '(Completa con los materiales, espacios y apoyos de tu escuela y tu comunidad.)';
      evid = 'Producciones de cada fase y ' + pr + '.';
      inst = ['Lista de cotejo', 'Registro anecdótico', 'Autoevaluación'];
    }
    if (!pdas.length) { err.textContent = 'Marca al menos un PDA.'; err.hidden = false; $('#g-pda').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    err.hidden = true;
    var tit2 = $('#g-titulo-otro').value.trim(); if (p && tit2) titulo = tit2;
    var ejes = Array.prototype.map.call(document.querySelectorAll('input[name=eje]:checked'), function (i) { return i.value; });
    var escuela = $('#g-escuela').value.trim(), docente = $('#g-docente').value.trim(), grupo = $('#g-grupo').value.trim(), dur = $('#g-dur').value;
    var M = MET[met], total = ses.reduce(function (a, b) { return a + b; }, 0);
    var h = '';
    h += '<h2 class="d-tit">Planeación didáctica: «' + esc(titulo) + '»</h2>';
    h += '<table class="d-tabla"><tbody>' +
      (escuela ? '<tr><th>Escuela</th><td>' + esc(escuela) + '</td></tr>' : '') +
      (docente ? '<tr><th>Maestra o maestro</th><td>' + esc(docente) + '</td></tr>' : '') +
      '<tr><th>Grado' + (grupo ? ' y grupo' : '') + '</th><td>' + g + '.º de primaria' + (grupo ? ' · ' + esc(grupo) : '') + '</td></tr>' +
      '<tr><th>Fase</th><td>' + NFASE[f] + '</td></tr>' +
      '<tr><th>Campo formativo</th><td>' + esc(CAMPOS[cp]) + '</td></tr>' +
      '<tr><th>Metodología</th><td>' + esc(M.n) + '</td></tr>' +
      '<tr><th>Duración</th><td>' + total + ' sesiones de ' + esc(dur) + ' minutos</td></tr>' +
      '</tbody></table>';
    h += '<h3>Situación o problemática de la comunidad</h3><p>' + esc(sit) + '</p>';
    if (preg) h += '<h3>Pregunta que guía el proyecto</h3><p>' + esc(preg) + '</p>';
    h += '<h3>Producto</h3><p>' + esc(prod) + '</p>';
    h += '<h3>Contenido (' + NFASE[f].split(' (')[0] + ')</h3><p>«' + esc(c[1]) + '»</p>';
    h += '<h3>Procesos de desarrollo de aprendizaje (PDA) de ' + g + '.º</h3><ul>' + pdas.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    h += '<h3>Ejes articuladores</h3>' + (ejes.length ? '<p>' + ejes.map(esc).join(' · ') + '</p>' : '<p>(Marca en el generador los ejes que trabaja el proyecto.)</p>');
    h += '<h3>Secuencia didáctica</h3><table class="d-tabla d-ses"><thead><tr><th>' + (met === 'abp' ? 'Momento' : met === 'as' ? 'Etapa' : 'Fase') + '</th><th>Actividades</th><th>Sesiones</th></tr></thead><tbody>' +
      M.f.map(function (x, i) { return '<tr><td><b>' + esc(x[0]) + '</b>' + (x[1] ? '<span class="d-desc">' + esc(x[1]) + '</span>' : '') + '</td><td>' + esc(act[i]) + '</td><td>' + ses[i] + '</td></tr>'; }).join('') + '</tbody></table>';
    h += '<h3>Recursos</h3><p>' + esc(rec) + '</p>';
    h += '<h3>Evaluación formativa</h3><p><b>Evidencias:</b> ' + esc(evid) + '</p><p><b>Instrumentos:</b> ' + inst.map(esc).join(', ') + '.</p>';
    h += '<h4>Lista de cotejo</h4><table class="d-tabla d-rub"><thead><tr><th>Rasgo a observar (PDA de ' + g + '.º)</th><th>Lo logra</th><th>En proceso</th><th>Requiere apoyo</th></tr></thead><tbody>' +
      pdas.map(function (t) { return '<tr><td>' + esc(t) + '</td><td></td><td></td><td></td></tr>'; }).join('') +
      '<tr><td>Participa en la elaboración de ' + esc(prod.charAt(0).toLowerCase() + prod.slice(1).replace(/\.$/, '')) + ' y explica qué aprendió.</td><td></td><td></td><td></td></tr>' +
      '</tbody></table><p class="d-peq">Cuando alguien quede «en proceso» o «requiere apoyo», usa el registro de la evaluación formativa para acordar con la niña o el niño qué hacer; el error se trabaja, no se castiga.</p>';
    h += '<h3>Adecuaciones para la inclusión</h3><ul>' +
      '<li>Ofrecer la información en varios formatos (oral, escrita, con imágenes u objetos) y en la lengua de la comunidad cuando haga falta.</li>' +
      '<li>Permitir distintas formas de participar y de entregar el producto (dibujo, texto, exposición oral, maqueta), con roles a elegir dentro del equipo.</li>' +
      '<li>Prever apoyos concretos (pareja de apoyo, tarjetas con palabras clave, más tiempo) describiendo el apoyo, no a la persona.</li></ul>';
    h += '<p class="d-aviso">Planeación generada con Docente Listo (docentelisto.github.io), herramienta independiente y no oficial. El contenido y los PDA son texto literal del Programa de Estudio para la Educación Primaria: Programa Sintético de la ' + NFASE[f].split(' (')[0] + ' (SEP, 2024, ' + esc(FUENTE[f]) + '), establecido por el Acuerdo 08/08/23 publicado en el Diario Oficial de la Federación el 15/08/2023. Contextualízala con el programa analítico de tu escuela.</p>';
    $('#g-doc').innerHTML = h;
    $('#g-resultado').hidden = false;
    $('#g-resultado').scrollIntoView({ behavior: 'smooth', block: 'start' });
    var n = 0; try { n = (+localStorage.getItem('dl_gen') || 0) + 1; localStorage.setItem('dl_gen', n); } catch (x) {}
    $('#g-aviso-gratis').hidden = n < 3;
    gc('generar-' + cp + '-' + g + (p ? '' : '-propio'), 'Generar planeación');
  }

  function copiar() {
    var doc = $('#g-doc'), est = $('#g-estado');
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([doc.innerHTML], { type: 'text/html' }), 'text/plain': new Blob([doc.innerText], { type: 'text/plain' }) })]).then(function () { est.textContent = 'Copiada. Pégala en Word o Google Docs.'; }, fallback);
      } else fallback();
    } catch (x) { fallback(); }
    function fallback() {
      var rng = document.createRange(); rng.selectNodeContents(doc); var s = window.getSelection(); s.removeAllRanges(); s.addRange(rng);
      try { document.execCommand('copy'); est.textContent = 'Copiada. Pégala en Word o Google Docs.'; } catch (y) { est.textContent = 'Selecciona el documento y cópialo con Ctrl+C.'; }
      s.removeAllRanges();
    }
    gc('copiar', 'Copiar planeación');
  }
  function word() {
    var css = 'body{font-family:Arial,sans-serif;font-size:11pt}table{border-collapse:collapse;width:100%}th,td{border:1px solid #999;padding:4px;vertical-align:top;text-align:left}h2{font-size:15pt}h3{font-size:12pt;margin-top:14pt}h4{font-size:11pt}';
    var html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>' + css + '</style></head><body>' + $('#g-doc').innerHTML + '</body></html>';
    var blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'planeacion-didactica-' + grado() + '-primaria-' + campo().toLowerCase() + '.doc';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    gc('descargar-word', 'Descargar Word');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var q = new URLSearchParams(location.search);
    if (q.get('grado') && FASE[q.get('grado')]) $('#g-grado').value = q.get('grado');
    if (q.get('campo') && CAMPOS[q.get('campo')]) $('#g-campo').value = q.get('campo');
    pintarEjes([]);
    function todo() { pintarProyectos(); var p = proySel(); pintarEjes(p ? p.ejes : []); }
    todo();
    $('#g-grado').addEventListener('change', todo);
    $('#g-campo').addEventListener('change', todo);
    $('#g-proy').addEventListener('change', function () { var p = proySel(); pintarEjes(p ? p.ejes : []); });
    $('#g-cont').addEventListener('change', pintarPDA);
    document.addEventListener('change', function (e) { if (e.target.name === 'pda') contar(); });
    $('#g-form').addEventListener('submit', generar);
    $('#g-copiar').addEventListener('click', copiar);
    $('#g-word').addEventListener('click', word);
    $('#g-pdf').addEventListener('click', function () { gc('pdf', 'Imprimir PDF'); window.print(); });
    document.querySelectorAll('a[data-comprar]').forEach(function (a) { a.addEventListener('click', function () { gc('clic-comprar', 'Clic Comprar (generador MX)'); }); });
  });
})();
