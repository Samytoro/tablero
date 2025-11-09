const TEST_CASES_DATA = [
  {
    "id": "TC-FUNC-001",
    "descripcion": "Validación de campos obligatorios OK (HU-001, REQ-04)",
    "prioridad": "Alto",
    "datos_entrada": "JSON con `title, description, acceptance_criteria, assigned_to, effort, priority, area, iteration` (ver ejemplo similar a `huValida` en `tests/playwright/api/api.data.ts`)",
    "precondiciones": "1) Servicio API en `http://localhost:8001` 2) `curl` o HTTP client",
    "pasos": "1) Abrir terminal 2) `cd /mnt/data/gadget_inspector_repo` 3) `curl -s -X POST http://localhost:8001/validar -H \"Content-Type: application/json\" -d '@tests/playwright/api/payloads/hu_valida.json'` (o body equivalente)",
    "resultado_esperado": "HTTP 200; `errors=[]`; `summary=\"0 errors\"`"
  },
  {
    "id": "TC-FUNC-002",
    "descripcion": "Campo obligatorio faltante: `title` (HU-001, REQ-04)",
    "prioridad": "Alto",
    "datos_entrada": "JSON de US sin `title` (ver `huSinTitulo` en `api.data.ts`)",
    "precondiciones": "Servicio API activo",
    "pasos": "1) Terminal 2) `cd` al repo 3) `curl -X POST http://localhost:8001/validar -H \"Content-Type: application/json\" -d '@tests/playwright/api/payloads/hu_sin_title.json'`",
    "resultado_esperado": "200; `errors` incluye `{field:\"title\", code:\"MISSING_FIELD\"}` y sugerencia"
  },
  {
    "id": "TC-FUNC-003",
    "descripcion": "Múltiples faltantes: `title` y `effort` (HU-001)",
    "prioridad": "Alto",
    "datos_entrada": "JSON sin `title` y sin `effort`",
    "precondiciones": "Servicio API activo",
    "pasos": "1) `curl POST /validar` con payload que omite ambos 2) Ver respuesta",
    "resultado_esperado": "200; `errors` contiene ambos campos; `summary=\"2 errors\"`"
  },
  {
    "id": "TC-FUNC-004",
    "descripcion": "Formato Como/Quiero/Para correcto (HU-002, REQ-03)",
    "prioridad": "Alto",
    "datos_entrada": "JSON con narrativa válida (ver `huConNarrativaValida`/equivalente)",
    "precondiciones": "Regla de narrativa habilitada",
    "pasos": "1) `curl POST /validar` con US válida en narrativa 2) Inspeccionar body",
    "resultado_esperado": "200; no aparece `INVALID_NARRATIVE`"
  },
  {
    "id": "TC-FUNC-005",
    "descripcion": "Narrativa inválida (HU-002, REQ-03)",
    "prioridad": "Alto",
    "datos_entrada": "JSON sin rol o propósito (ver `huNarrativaInvalida`)",
    "precondiciones": "Regla activa",
    "pasos": "1) `curl POST /validar` con US inválida 2) Revisar respuesta",
    "resultado_esperado": "200; error `INVALID_NARRATIVE` con detalle"
  },
  {
    "id": "TC-FUNC-006",
    "descripcion": "Reglas compuestas AND/OR (HU-002)",
    "prioridad": "Medio",
    "datos_entrada": "JSON que cumple por sinónimo B (ver `api.data.ts`)",
    "precondiciones": "Regla compuesta configurada",
    "pasos": "1) `curl POST /validar` 2) Ver body",
    "resultado_esperado": "Cumple narrativa; sin error de narrativa"
  },
  {
    "id": "TC-FUNC-007",
    "descripcion": "Idoneidad apta (HU-003)",
    "prioridad": "Alto",
    "datos_entrada": "US con criterios medibles (Gherkin)",
    "precondiciones": "Motor/idoneidad activo",
    "pasos": "1) `curl POST /validar` 2) Ver body",
    "resultado_esperado": "`fit_for_purpose=true`; `errors=[]`"
  },
  {
    "id": "TC-FUNC-008",
    "descripcion": "Idoneidad no apta (criterios vagos) (HU-003)",
    "prioridad": "Alto",
    "datos_entrada": "US con criterios vagos (“mejorar”)",
    "precondiciones": "Motor activo",
    "pasos": "1) `curl POST /validar` 2) Ver body",
    "resultado_esperado": "`UNMEASURABLE_ACCEPTANCE_CRITERIA`; sugerencia de reescritura"
  },
  {
    "id": "TC-FUNC-009",
    "descripcion": "Recomendación de descomposición (epic) (HU-003)",
    "prioridad": "Medio",
    "datos_entrada": "US muy grande (>2000 chars o >10 AC)",
    "precondiciones": "Umbrales configurados",
    "pasos": "1) `curl POST /validar` con US extensa 2) Ver body",
    "resultado_esperado": "Warning `SPLIT_RECOMMENDATION`"
  },
  {
    "id": "TC-FUNC-010",
    "descripcion": "Indicador claro de aptitud (HU-022)",
    "prioridad": "Medio",
    "datos_entrada": "US apta",
    "precondiciones": "Dashboard (Dynatrace) configurado",
    "pasos": "1) `POST /validar` 2) Inspeccionar payload devuelto 3) Abrir tablero",
    "resultado_esperado": "`fit_for_purpose:true` y estado visual en tablero"
  },
  {
    "id": "TC-FUNC-011",
    "descripcion": "Mensajes de error con contexto (HU-025)",
    "prioridad": "Medio",
    "datos_entrada": "US que viola regla X",
    "precondiciones": "Taxonomía de errores activa",
    "pasos": "1) `POST /validar` con US que falla 2) Ver errores",
    "resultado_esperado": "`errors[*]` con `field, code, description, example_fix`"
  },
  {
    "id": "TC-FUNC-012",
    "descripcion": "Clasificación por severidad (HU-025)",
    "prioridad": "Medio",
    "datos_entrada": "Lote de US con fallos",
    "precondiciones": "Dashboard activo",
    "pasos": "1) Enviar lote (script batch si existe o múltiples POST) 2) Abrir dashboard",
    "resultado_esperado": "Filtros por `severity` operan correctamente"
  },
  {
    "id": "TC-INT-013",
    "descripcion": "Extracción segura ADO (REQ-06)",
    "prioridad": "Crítico",
    "datos_entrada": "Credenciales válidas (PAT/OAuth)",
    "precondiciones": "Acceso 443 y variables de entorno seguras",
    "pasos": "1) Ejecutar script/cliente ADO del proyecto (si está) o stub 2) Revisar logs",
    "resultado_esperado": "Paginación y reintentos; no se exponen secretos"
  },
  {
    "id": "TC-INT-014",
    "descripcion": "Envío de métricas a Dynatrace (REQ-11, REQ-09)",
    "prioridad": "Crítico",
    "datos_entrada": "Resultados de validación",
    "precondiciones": "Endpoint/token DT válidos",
    "pasos": "1) Ejecutar exportador (si está en código) 2) Ver response",
    "resultado_esperado": "HTTPS con validación TLS; 2xx; reintentos en fallo; líneas con tags"
  },
  {
    "id": "TC-INT-015",
    "descripcion": "Mapeo de etiquetas amigables (REQ-10)",
    "prioridad": "Medio",
    "datos_entrada": "Archivo de mapeo presente",
    "precondiciones": "Config de mapeo",
    "pasos": "1) Ejecutar envío 2) Inspeccionar payload",
    "resultado_esperado": "Campos técnicos → etiquetas amigables"
  },
  {
    "id": "TC-INT-016",
    "descripcion": "Actualización desde repositorios (REQ-30)",
    "prioridad": "Medio",
    "datos_entrada": "Reglas en repo central",
    "precondiciones": "Conectividad activo",
    "pasos": "1) Disparar actualización 2) Validar que nuevas reglas apliquen",
    "resultado_esperado": "Reglas nuevas aplicadas sin reinicio; integridad OK"
  },
  {
    "id": "TC-SEC-017",
    "descripcion": "No registrar tokens en logs (HU-011, REQ-12/39)",
    "prioridad": "Crítico",
    "datos_entrada": "`AZURE_TOKEN`, `DT_API_KEY`",
    "precondiciones": "Logging JSON activo",
    "pasos": "1) Ejecutar flujo normal 2) Abrir logs centralizados",
    "resultado_esperado": "No hay secretos en logs; masking en headers"
  },
  {
    "id": "TC-SEC-018",
    "descripcion": "TLS obligatorio en integraciones (HU-011, REQ-11)",
    "prioridad": "Crítico",
    "datos_entrada": "Endpoints externos",
    "precondiciones": "Cert store configurado",
    "pasos": "1) Forzar `http://` 2) Ejecutar integración",
    "resultado_esperado": "Conexión rechazada; sólo HTTPS válido"
  },
  {
    "id": "TC-SEC-019",
    "descripcion": "HMAC inválido rechaza payload (HU-012)",
    "prioridad": "Alto",
    "datos_entrada": "Request con `X-HMAC` incorrecto",
    "precondiciones": "Clave HMAC configurada",
    "pasos": "1) Enviar POST externo con HMAC inválido 2) Ver respuesta",
    "resultado_esperado": "401/422; auditoría del intento"
  },
  {
    "id": "TC-SEC-020",
    "descripcion": "Integridad de resultados antes de métricas (HU-012)",
    "prioridad": "Alto",
    "datos_entrada": "Resultados alterados",
    "precondiciones": "Hash esperado",
    "pasos": "1) Alterar body 2) Intentar enviar",
    "resultado_esperado": "Mismatch detectado; reintento/bloqueo; evento logueado"
  },
  {
    "id": "TC-SEC-021",
    "descripcion": "Auditoría de ejecución (HU-013, REQ-29/48/77)",
    "prioridad": "Alto",
    "datos_entrada": "Validación exitosa y fallida",
    "precondiciones": "Almacenamiento inmutable",
    "pasos": "1) Ejecutar validaciones 2) Consultar auditoría",
    "resultado_esperado": "Registros con `actor_id,timestamp,us_id,result,error_codes`; acceso RO"
  },
  {
    "id": "TC-SEC-022",
    "descripcion": "Inmutabilidad de auditoría (HU-013)",
    "prioridad": "Alto",
    "datos_entrada": "Registro creado",
    "precondiciones": "RO enforcement",
    "pasos": "1) Intentar modificar registro 2) Ver respuesta",
    "resultado_esperado": "Operación denegada; intento auditado"
  },
  {
    "id": "TC-SEC-023",
    "descripcion": "Autenticación requerida (HU-014, REQ-59/49)",
    "prioridad": "Crítico",
    "datos_entrada": "Request sin token",
    "precondiciones": "IdP configurado",
    "pasos": "1) `curl` a endpoint protegido sin token 2) Repetir con token",
    "resultado_esperado": "401 sin token; 200 con token y scope correcto"
  },
  {
    "id": "TC-SEC-024",
    "descripcion": "MFA en operaciones críticas (HU-014, REQ-49)",
    "prioridad": "Alto",
    "datos_entrada": "Usuario admin",
    "precondiciones": "MFA habilitado",
    "pasos": "1) Intentar modificar reglas sin MFA 2) Completar MFA",
    "resultado_esperado": "Bloqueo sin MFA; éxito después de MFA"
  },
  {
    "id": "TC-SEC-025",
    "descripcion": "Autorización por rol/scope (HU-015)",
    "prioridad": "Alto",
    "datos_entrada": "Token rol `viewer`",
    "precondiciones": "Roles definidos",
    "pasos": "1) `POST /rules/update` con token viewer",
    "resultado_esperado": "403 Forbidden; intento auditado"
  },
  {
    "id": "TC-SEC-026",
    "descripcion": "No repudio mediante firmas (HU-016)",
    "prioridad": "Medio",
    "datos_entrada": "Operación de cambio",
    "precondiciones": "Huellas/firmas activas",
    "pasos": "1) Cambiar regla 2) Consultar registro",
    "resultado_esperado": "Registro con hash/huella vinculado a actor y timestamp"
  },
  {
    "id": "TC-PERF-027",
    "descripcion": "p95 < 500ms validación individual (HU-004, REQ-31)",
    "prioridad": "Alto",
    "datos_entrada": "US típica",
    "precondiciones": "Staging/dataset",
    "pasos": "1) `k6 run tests/performance/K6/tests/scenarios/us_validation_test.js` 2) Ajustar VUs según `resources/config/scenario_config.js`",
    "resultado_esperado": "p95 < 500ms; métrica en Dynatrace (si aplica)"
  },
  {
    "id": "TC-PERF-028",
    "descripcion": "Promedio < 100ms (HU-004)",
    "prioridad": "Medio",
    "datos_entrada": "US típica",
    "precondiciones": "Carga 1 VU",
    "pasos": "1) Ejecutar mismo escenario con 1 VU 2) Revisar promedio",
    "resultado_esperado": "avg < 100ms"
  },
  {
    "id": "TC-PERF-029",
    "descripcion": "Fail-fast payload malformado (HU-004)",
    "prioridad": "Alto",
    "datos_entrada": "JSON inválido",
    "precondiciones": "Servicio activo",
    "pasos": "1) `curl -X POST /validar -d '{malformado'`",
    "resultado_esperado": "HTTP 400 < 50ms; mensaje claro"
  },
  {
    "id": "TC-PERF-030",
    "descripcion": "Uso de memoria < 500MB (HU-005, REQ-46)",
    "prioridad": "Alto",
    "datos_entrada": "US grande",
    "precondiciones": "Profiler/medición",
    "pasos": "1) Ejecutar validación repetida 2) Medir RSS (p.ej. `ps`, `memory_profiler`)",
    "resultado_esperado": "Máximo < 500MB; sin leak"
  },
  {
    "id": "TC-PERF-031",
    "descripcion": "CPU < 80% a 20 req/s (HU-005)",
    "prioridad": "Medio",
    "datos_entrada": "20 req/s por 5 min",
    "precondiciones": "Monitoreo activo",
    "pasos": "1) `k6` con 20 rps sostenidos 2) Medir CPU por proceso",
    "resultado_esperado": "CPU < 80% promedio/proceso"
  },
  {
    "id": "TC-PERF-032",
    "descripcion": "Throughput ≥ 50 req/s sostenido (HU-006, REQ-32)",
    "prioridad": "Alto",
    "datos_entrada": "K6 5 min",
    "precondiciones": "Staging listo",
    "pasos": "1) `k6 run tests/performance/K6/tests/scenarios/us_validation_test.js` 2) Medir throughput",
    "resultado_esperado": "≥50 req/s; errores <1%; p95 < 500ms"
  },
  {
    "id": "TC-REL-033",
    "descripcion": "Degradación controlada sobrecapacidad (HU-006)",
    "prioridad": "Alto",
    "datos_entrada": "Stress VUs crecientes",
    "precondiciones": "Rate limit configurado",
    "pasos": "1) Incrementar VUs en `scenario_config.js` 2) Observar",
    "resultado_esperado": "503/429 temporales; evento `capacity_breakpoint`"
  },
  {
    "id": "TC-REL-034",
    "descripcion": "Modo degrade con sobrecarga (HU-008)",
    "prioridad": "Alto",
    "datos_entrada": "Ráfaga de requests",
    "precondiciones": "Feature degrade activo",
    "pasos": "1) Ráfaga k6 2) Observar responses",
    "resultado_esperado": "Respuestas claras en degrade; operaciones críticas ok"
  },
  {
    "id": "TC-REL-035",
    "descripcion": "Circuit breaker y backoff (HU-009)",
    "prioridad": "Alto",
    "datos_entrada": "Dependencia inestable",
    "precondiciones": "CB configurado",
    "pasos": "1) Simular fallos en dependencia 2) Observar",
    "resultado_esperado": "CB abre; retries exponenciales; servicio operativo"
  },
  {
    "id": "TC-REL-036",
    "descripcion": "Failover entre endpoints (HU-009)",
    "prioridad": "Alto",
    "datos_entrada": "2 endpoints",
    "precondiciones": "Routing configurado",
    "pasos": "1) Caer endpoint A 2) Invocar",
    "resultado_esperado": "Uso de endpoint B; evento de failover"
  },
  {
    "id": "TC-REL-037",
    "descripcion": "Recuperación automática (HU-010)",
    "prioridad": "Alto",
    "datos_entrada": "Kill de proceso",
    "precondiciones": "Orquestador activo",
    "pasos": "1) Matar réplica 2) Medir MTTR",
    "resultado_esperado": "Recupera < 2 min; servicio operativo"
  },
  {
    "id": "TC-USAB-038",
    "descripcion": "CLI/operabilidad básica (HU-024, REQ-16)",
    "prioridad": "Medio",
    "datos_entrada": "`justfile`/CLI si existe",
    "precondiciones": "Entorno listo",
    "pasos": "1) Ejecutar comandos definidos (ej. `just reprocess-sample`, `just tail-logs` si están)",
    "resultado_esperado": "Acciones correctas; mensajes claros"
  },
  {
    "id": "TC-USAB-039",
    "descripcion": "Dashboard claro y estético (HU-026, REQ-26)",
    "prioridad": "Bajo",
    "datos_entrada": "Datos reales",
    "precondiciones": "Dashboard configurado",
    "pasos": "1) Abrir tablero 2) Revisar secciones",
    "resultado_esperado": "Secciones aptitud/errores/latencia/throughput; colores semánticos"
  },
  {
    "id": "TC-ACC-040",
    "descripcion": "Accesibilidad de documentación (HU-027)",
    "prioridad": "Medio",
    "datos_entrada": "Docs MD/HTML",
    "precondiciones": "Validador WCAG",
    "pasos": "1) Revisar con lector de pantalla 2) Auditar contraste",
    "resultado_esperado": "Navegable; headings correctos; contraste AA"
  },
  {
    "id": "TC-PORT-041",
    "descripcion": "Instalación vía Docker y .env (HU-028, REQ-54/38)",
    "prioridad": "Medio",
    "datos_entrada": "Imagen + `.env`",
    "precondiciones": "Pipeline build ok",
    "pasos": "1) Levantar contenedor 2) Probar `POST /validar`",
    "resultado_esperado": "200 con payload ejemplo; error claro si falta variable"
  },
  {
    "id": "TC-PORT-042",
    "descripcion": "Adaptabilidad por provider (HU-029)",
    "prioridad": "Medio",
    "datos_entrada": "`PROVIDER=aws/azure`",
    "precondiciones": "Adapters disponibles",
    "pasos": "1) Desplegar con cada provider 2) Probar",
    "resultado_esperado": "Adaptador correcto; integraciones al provider"
  },
  {
    "id": "TC-PORT-043",
    "descripcion": "Compatibilidad Python 3.10/3.11 (REQ-36)",
    "prioridad": "Medio",
    "datos_entrada": "Suite tests",
    "precondiciones": "Matriz CI",
    "pasos": "1) `pytest -q` en 3.10 y 3.11",
    "resultado_esperado": "Suite pasa en ambas; sin deprecaciones críticas"
  },
  {
    "id": "TC-PORT-044",
    "descripcion": "Reemplazo de adaptador (HU-030)",
    "prioridad": "Medio",
    "datos_entrada": "Alt adapter",
    "precondiciones": "Factory configurada",
    "pasos": "1) Inyectar adapter (config) 2) Correr contratos",
    "resultado_esperado": "Contratos pasan; sin cambios en dominio"
  },
  {
    "id": "TC-COMP-045",
    "descripcion": "Formatos JSON/YAML (HU-031)",
    "prioridad": "Medio",
    "datos_entrada": "US JSON/YAML",
    "precondiciones": "Parsers activos",
    "pasos": "1) `curl -H \"Content-Type: application/json\"` 2) `curl -H \"Content-Type: application/x-yaml\"`",
    "resultado_esperado": "Ambos 200; equivalentes"
  },
  {
    "id": "TC-COMP-046",
    "descripcion": "Versionado contrato v1/v2 (HU-031)",
    "prioridad": "Medio",
    "datos_entrada": "Payloads v1/v2",
    "precondiciones": "Modo compat",
    "pasos": "1) Enviar v1 y v2 2) Revisar",
    "resultado_esperado": "Ambos aceptados; warnings sólo deprecados"
  },
  {
    "id": "TC-SEC-047",
    "descripcion": "Firewalls/ACL respetadas (REQ-71/66/67)",
    "prioridad": "Alto",
    "datos_entrada": "Reglas de red",
    "precondiciones": "FW activo",
    "pasos": "1) Intentar tráfico fuera de IPs autorizadas",
    "resultado_esperado": "Bloqueo; logs del intento"
  },
  {
    "id": "TC-OPS-048",
    "descripcion": "Logs JSON y centralización (REQ-12/39/84)",
    "prioridad": "Alto",
    "datos_entrada": "Flujo normal",
    "precondiciones": "Agente logs activo",
    "pasos": "1) Ejecutar operaciones 2) Ver en ELK/Splunk",
    "resultado_esperado": "Logs con `timestamp, level, module, msg, context`"
  },
  {
    "id": "TC-SEC-049",
    "descripcion": "Gestión segura de secretos (REQ-73/13)",
    "prioridad": "Crítico",
    "datos_entrada": "Credenciales",
    "precondiciones": "Vault/ENV protegido",
    "pasos": "1) Arrancar servicio 2) Buscar secretos en archivos/repos",
    "resultado_esperado": "No hay secretos en texto plano; cargados desde vault/ENV"
  },
  {
    "id": "TC-RES-050",
    "descripcion": "Backups diarios y restauración (REQ-69/79/87)",
    "prioridad": "Alto",
    "datos_entrada": "Config/logs",
    "precondiciones": "Job de backup",
    "pasos": "1) Forzar backup 2) Restaurar en staging",
    "resultado_esperado": "Backups presentes; restauración exitosa; RTO simulado < 4h"
  },
  {
    "id": "TC-MANT-051",
    "descripcion": "Pruebas automatizadas y cobertura (REQ-21/43/45)",
    "prioridad": "Alto",
    "datos_entrada": "Suite CI",
    "precondiciones": "CI activo",
    "pasos": "1) `pytest -q` 2) Generar cobertura (`coverage run -m pytest && coverage html`)",
    "resultado_esperado": "≥90% líneas; gates bloquean si baja"
  },
  {
    "id": "TC-ALERT-052",
    "descripcion": "Umbrales y alertas críticas (REQ-17/70/58)",
    "prioridad": "Alto",
    "datos_entrada": "Reglas alertas",
    "precondiciones": "Monitoring activo",
    "pasos": "1) Simular caída p95/uptime 2) Ver alertas",
    "resultado_esperado": "Alertas generadas; destinatarios correctos; severidad adecuada"
  },
  {
    "id": "TC-LEGAL-053",
    "descripcion": "GDPR/retención/borrado seguro (REQ-56/50)",
    "prioridad": "Crítico",
    "datos_entrada": "Datos personales de prueba",
    "precondiciones": "Módulos de anonimización",
    "pasos": "1) Ejecutar validación 2) Solicitar borrado 3) Auditar",
    "resultado_esperado": "Datos anonimizados; borrado verificado; trazabilidad"
  },
  {
    "id": "TC-SEC-054",
    "descripcion": "SSO corporativo funcionando (REQ-59/27)",
    "prioridad": "Alto",
    "datos_entrada": "Cuenta corporativa",
    "precondiciones": "IdP integrada",
    "pasos": "1) Login SSO 2) Acceso a endpoints protegidos",
    "resultado_esperado": "SSO exitoso; roles sincronizados"
  }
  ];