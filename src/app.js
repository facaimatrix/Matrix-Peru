// ============================================================================
// MatrixPro Peru — frontend logic
// ============================================================================
const invoke = window.__TAURI__.core.invoke;

// ── i18n ─────────────────────────────────────────────────────────────────────
const T = {
  es: {
    title_sub: "Simulador de Crecimiento Forestal Basado en Modelo Matricial",
    tab_input: "📥&nbsp; Parámetros de Entrada", tab_output: "📊&nbsp; Resultados",
    sec_location: " Coordenadas de Ubicación",
    map_hint: "📍 Ingrese manualmente o haga clic en el mapa — el clic completa ambos campos",
    lbl_lat: "Latitud (°)", lbl_lon: "Longitud (°)",
    sec_map: " Perú — Haga clic en el mapa para seleccionar ubicación",
    sec_stand: " Estado del Rodal",
    stand_init: "🌱 Estado Inicial del Rodal", stand_tgt: "🎯 Estado Objetivo del Rodal",
    btn_manual: "✏ Ingresar Manualmente", btn_autofill: "📍 Autocompletar desde Mapa",
    btn_copy: "= Igual al Inicial",
    th_dbh: "Clase DAP (cm)", th_tph_input: "Árboles / Hectárea",
    sec_params: " Parámetros de Simulación",
    lbl_sim_length: "Duración de Simulación (años)",
    lbl_first_harvest: "Año de Primera Cosecha", lbl_cutting_cycle: "Ciclo de Corta (años)",
    btn_run: "▶&nbsp; Ejecutar Simulación", btn_get_data: "⬇&nbsp; Obtener Datos",
    sub_tph: "🌳 Árboles por Hectárea", sub_ba: "📐 Área Basal",
    sub_agb: "🌿 Biomasa", sub_div: "📊 Índices de Diversidad",
    loading: "Cargando…", data_error: "Error de datos",
    ready: (n) => `Listo — ${n} parcelas`,
    err_lat_range: "Latitud fuera del rango de Perú",
    err_lon_range: "Longitud fuera del rango de Perú",
    err_enter_coords: "⚠ Por favor ingrese Latitud y Longitud primero.",
    err_outside_forest_autofill: "⚠ El punto está fuera del área forestal — autocompletar no disponible.",
    err_outside_forest_warn: "⚠ El punto seleccionado está fuera del área forestal — valores del rodal establecidos en cero.",
    ok_autofill: (km) => `✅ Rodal inicial completado desde la parcela más cercana (~${km} km desde la ubicación ingresada).`,
    err_no_coords: "Ingrese latitud y longitud primero.", err_outside_peru: "Las coordenadas están fuera del rango de Perú.",
    running: "Ejecutando…", err_sim: "⚠ Error de Simulación",
    chart_year: "Año", tph_chart_label: "Total Árboles/ha", tph_y: "Árboles / ha",
    sec_tph_chart: "Total de Árboles por Hectárea en el Tiempo",
    sec_tph_table: "Árboles Anuales por Hectárea — por Clase DAP",
    th_year: "Año", th_total_tph: "TPH Total", th_harv_tph: "TPH Cosechado", th_harvest: "Cosecha",
    ba_chart_label: "Área Basal Total (m²/ha)", ba_y: "Área Basal (m²/ha)",
    sec_ba_chart: "Área Basal Total en el Tiempo (m²/ha)", sec_ba_table: "Área Basal Total Anual",
    th_ba: "AB Total (m²/ha)",
    agb_chart_label: "BAS Total (Mg/ha)", agb_y: "BAS (Mg/ha)",
    sec_agb_chart: "Biomasa Aérea Total en el Tiempo (Mg/ha)", sec_agb_table: "Biomasa Aérea Total Anual",
    th_agb: (gec) => `BAS Total (Mg/ha) — GEC ${gec}`,
    th_change: "Cambio respecto al Año Anterior", th_pct: "% Cambio",
    sec_s1_chart: "Índice de Shannon (S1) — H'", sec_s2_chart: "Índice de Simpson (S2) — D",
    sec_div_table: "Índices de Diversidad Anuales — S1 (Shannon) & S2 (Simpson)",
    s1_label: "Índice de Shannon S1 (H')", s1_y: "Shannon H'",
    s2_label: "Índice de Simpson S2 (D)", s2_y: "Simpson D",
    th_s1: "Shannon S1 (H')", th_s2: "Simpson S2 (D)",
    btn_dl: "⬇ Descargar CSV",
    logo_alt: "Logo de MatrixPro Peru",
    map_osm: "OpenStreetMap", map_satellite: "Satélite (Esri)",
    country: "Perú",
    err_load_data: (err) =>
      `No se pudieron cargar los archivos de datos:\n\n${err}\n\nAsegúrese de que perudata.csv y los tres archivos model_*.json estén en src-tauri/data/.`,
    csv_year: "Año", csv_total_tph: "TPH_Total", csv_harv_prefix: "Cosecha_",
    csv_total_harvested: "Total_Cosechado", csv_harvest_year: "Año_Cosecha",
    csv_total_ba: "AB_Total_m2ha", csv_total_agb: "BAS_Total_Mgha",
    csv_shannon: "Shannon_S1", csv_simpson: "Simpson_S2",
    csv_file_tph: "tph_resultados", csv_file_ba: "ab_resultados",
    csv_file_agb: "bas_resultados", csv_file_div: "diversidad_resultados",
    // Volume & Economics
    sub_vol: "🪵 Volumen", sub_econ: "💰 Economía",
    sec_econ: " Parámetros Económicos",
    econ_placeholder: "⚠ Los valores por defecto son referenciales (marcadores de posición) a la espera de los datos de los socios peruanos. Los resultados de volumen y economía son solo ilustrativos.",
    econ_unavailable: (e) => `⚠ Parámetros económicos no disponibles: ${e}`,
    btn_econ_default: "↺ Usar Valores por Defecto", btn_econ_clear: "⟲ Borrar Valores",
    lbl_currency: "Moneda", lbl_rate: "Tasa de Interés (%)",
    lbl_reentry: (c) => `Costo de Reingreso (${perUnit(c, "ha")})`,
    lbl_extraction: (c) => `Costo de Extracción (${perUnit(c, "m³")})`,
    lbl_min_dbh: "Diámetro Mínimo de Corta",
    lbl_terminal: "Incluir el valor de la madera en pie al final del horizonte",
    th_vol_tree: "Vol./Árbol (m³)", th_price: (c) => `Precio (${perUnit(c, "m³")})`,
    econ_vol_note: (z) => `Volumen por árbol: ${z}. Las clases por debajo del diámetro mínimo de corta (atenuadas) se cosechan pero no se venden.`,
    econ_zone: (z) => `zona ecológica ${z}`,
    econ_zone_default: (z) => `zona ${z} sin curva propia — se usa la curva por defecto`,
    econ_zone_unknown: "curva por defecto (la zona se conoce al autocompletar o ejecutar)",
    econ_missing: (l) => `Complete o corrija los parámetros económicos para ver los resultados: ${l}.`,
    econ_prices_of: (l) => `precios de ${l}`,
    econ_no_harvest: "No hay cosechas en esta simulación — ajuste el Año de Primera Cosecha o el Ciclo de Corta.",
    kpi_npv: "VAN Total", kpi_revenue: "Ingresos (nominales)", kpi_costs: "Costos (nominales)",
    kpi_vol_sold: "Volumen Vendido (m³/ha)", kpi_sales: "Cosechas con Venta",
    kpi_terminal: "VP del Valor Final en Pie",
    sec_npv_chart: (c) => `Valor Actual Neto Acumulado (${perUnit(c, "ha")})`,
    npv_label: (c) => `VAN acumulado (${perUnit(c, "ha")})`, npv_y: (c) => `VAN (${perUnit(c, "ha")})`,
    sec_net_chart: (c) => `Ingreso Neto por Cosecha (${perUnit(c, "ha")})`,
    net_label: (c) => `Ingreso neto (${perUnit(c, "ha")})`,
    sec_econ_table: "Registro de Cosechas",
    th_vol_cut: "Vol. Cortado (m³/ha)", th_vol_sold: "Vol. Vendido (m³/ha)",
    th_revenue: (c) => `Ingresos (${perUnit(c, "ha")})`, th_costs: (c) => `Costos (${perUnit(c, "ha")})`,
    th_net: (c) => `Neto (${perUnit(c, "ha")})`, th_pv: (c) => `VP (${perUnit(c, "ha")})`, th_cum_npv: (c) => `VAN Acum. (${perUnit(c, "ha")})`,
    th_terminal_row: (y) => `Valor en pie, año ${y}`,
    econ_formula: (r) => `VP = neto / (1 + ${r}%)^año. Costos = reingreso + extracción × volumen vendido; una cosecha que no vende nada no tiene costo.`,
    sec_vol_chart: "Volumen Total en Pie en el Tiempo (m³/ha)", sec_vol_table: "Volumen Total en Pie Anual",
    vol_chart_label: "Volumen en pie (m³/ha)", vol_y: "Volumen (m³/ha)",
    th_vol: (z) => `Volumen Total (m³/ha) — GEC ${z}`,
    vol_note: "Volumen de fuste = árboles/ha × volumen por árbol de economics.json, todas las clases DAP.",
    csv_file_vol: "volumen_resultados", csv_file_econ: "economia_resultados",
    csv_total_vol: "Vol_Total_m3ha", csv_vol_cut: "Vol_Cortado_m3ha", csv_vol_sold: "Vol_Vendido_m3ha",
    csv_revenue: "Ingresos", csv_costs: "Costos", csv_net: "Neto", csv_pv: "VP", csv_cum_npv: "VAN_Acum",
    csv_param: "Parametro", csv_value: "Valor", csv_terminal: "Valor_final_en_pie",
    csv_p_currency: "Moneda", csv_p_rate: "Tasa_interes_pct", csv_p_reentry: "Costo_reingreso_por_ha",
    csv_p_extraction: "Costo_extraccion_por_m3", csv_p_min_dbh: "DAP_minimo_corta_cm",
    csv_p_terminal: "Incluye_valor_final", csv_p_placeholder: "Valores_por_defecto_referenciales",
    csv_p_price: "Precio_por_m3_", csv_p_vol: "Vol_por_arbol_m3_", csv_npv: "VAN_total",
    // Stand View
    sub_stand: "🎬 Vista del Rodal",
    sv_title: "Rodal Simulado en el Tiempo", sv_empty: "Ejecute una simulación para ver el rodal.",
    sv_loading: "Cargando imágenes de árboles…", sv_png: "⬇ Guardar PNG", sv_gif: "⬇ Exportar GIF",
    sv_play: "▶ Reproducir", sv_pause: "⏸ Pausa", sv_play_tip: "Reproducir / pausa (espacio)",
    sv_first: "Primer año", sv_prev: "Año anterior", sv_next: "Año siguiente", sv_year: (y) => `Año ${y}`,
    sv_view: "Vista", sv_persp: "Perspectiva", sv_profile: "Perfil", sv_overhead: "Planta",
    sv_plot: "Parcela", sv_speed: "Velocidad", sv_rate: (v) => `${v} años/s`,
    sv_gifw: "Ancho GIF", sv_gifn: "Cuadros GIF", sv_upto: (n) => `hasta ~${n}`, sv_every: "cada año",
    sv_loop: "Repetir", sv_snags: "Muertos en pie", sv_stumps: "Tocones",
    sv_layout: "🎲 Nueva distribución", sv_layout_tip: "Nuevas posiciones aleatorias", sv_reset: "Restablecer vista",
    sv_aria: "Vista animada del rodal simulado",
    sv_note: "Vista en perspectiva: arrastre para girar, rueda para acercar. Cada árbol dibujado es un árbol de la parcela: en cada año, el número por clase DAP es igual a los árboles/ha simulados × el área de la parcela, redondeado. El crecimiento, la mortalidad, el reclutamiento y la cosecha siguen las tasas del modelo.",
    sv_note_generic: "Las posiciones, formas de copa y alturas no son resultados del modelo y son ilustrativas.",
    sv_note_genus: (n, p, k) => `El modelo no simula especies: a cada árbol se le asigna un género según su frecuencia observada por zona ecológica y clase DAP en el inventario (${n} árboles, ${p} parcelas; ${k}% de los árboles se dibujan según su género y el resto con formas genéricas). La mezcla de géneros no responde a la cosecha ni al tiempo. Las alturas siguen las medianas del inventario; las posiciones, formas y anchos de copa son ilustrativos.`,
    sv_shapes: "Formas", sv_by_genus: "Por género", sv_generic: "Genéricas",
    sv_illustrative_genus: "Posiciones, géneros y copas: ilustrativos.",
    sv_cap_persp: (s) => `Parcela de ${s} × ${s} m · jalones de esquina con bandas cada 10 m`,
    sv_cap_profile: (s, d) => `Perfil de una franja de ${s} × ${d} m por el centro de la parcela`,
    sv_cap_overhead: "Copas vistas desde arriba, color por clase DAP · naranja = tocón, gris = muerto en pie",
    sv_of: (n) => `de ${n}`, sv_harvest: (n) => `Cosecha: ${n} árboles/ha`,
    sv_trees: "Árboles", sv_ba: "Área basal", sv_agb: "Biomasa (BAS)",
    sv_recruited: "Reclutados este año", sv_died: "Murieron este año",
    sv_dist: "Árboles/ha por clase DAP (cm)", sv_sqrt: "escala √",
    sv_legend: "marca clara = rodal objetivo, naranja = cosechado este año",
    sv_map: "Planta", sv_trace: "Área basal (m²/ha)",
    sv_illustrative: "Posiciones, formas de copa y alturas: ilustrativas.",
    sv_sprites_for: (z) => ` (imágenes de ${z})`,
    sv_zones: { SA_11: "Bosque lluvioso tropical", SA_13: "Bosque seco tropical", SA_16: "Sistema montañoso tropical" },
    sv_encoding: (k) => `✕ Cancelar (${k}%)`, sv_mp4: "⬇ Exportar video", sv_vidw: "Tamaño video",
    sv_ready: (t, f, m) => `${t} listo: ${f} cuadros, ${m}. Elija dónde guardarlo…`,
    sv_saved_mp4: (p, s, m) => `Guardado: ${p} (${s} s, ${m})`, sv_stopped: "Exportación cancelada.",
    sv_faster: (v) => `Velocidad aumentada a ${v} años/s para no superar 3 minutos.`,
    sv_err_video: "este equipo no puede codificar video H.264; use el GIF",
    sv_saved: (p) => `Guardado: ${p}`, sv_saved_gif: (p, f, m) => `Guardado: ${p} (${f} cuadros, ${m})`,
    sv_cancelled: "Guardado cancelado.", sv_failed: (e) => `Error al exportar: ${e}`,
    sv_restarted: "se inició una nueva simulación",
    sv_err_manifest: "no se encontró assets/trees/manifest.json", sv_err_sprite: (f) => `no se puede cargar la imagen ${f}`,
    sv_err_zone: (z) => `no hay imágenes de árboles para la zona ${z}`,
    sv_file_gif: "rodal_simulacion", sv_file_png: "rodal_anio",
  },
  en: {
    title_sub: "Matrix Model Based Forest Growth Simulator",
    tab_input: "📥&nbsp; Input Parameters", tab_output: "📊&nbsp; Output",
    sec_location: " Location Coordinates",
    map_hint: "📍 Enter manually or click the map — map click auto-fills both fields",
    lbl_lat: "Latitude (°)", lbl_lon: "Longitude (°)",
    sec_map: " Peru — Click Map to Select Location",
    sec_stand: " Stand State Input",
    stand_init: "🌱 Initial Stand State", stand_tgt: "🎯 Target Stand State",
    btn_manual: "✏ Enter Manually", btn_autofill: "📍 Autofill from Map Location",
    btn_copy: "= Same as Initial",
    th_dbh: "DBH Class (cm)", th_tph_input: "Trees / Hectare",
    sec_params: " Simulation Parameters",
    lbl_sim_length: "Simulation Length (years)",
    lbl_first_harvest: "Year of First Harvest", lbl_cutting_cycle: "Cutting Cycle (years)",
    btn_run: "▶&nbsp; Run Simulation", btn_get_data: "⬇&nbsp; Get Input Data",
    sub_tph: "🌳 Trees per Hectare", sub_ba: "📐 Basal Area",
    sub_agb: "🌿 Biomass", sub_div: "📊 Diversity Indices",
    loading: "Loading…", data_error: "Data error",
    ready: (n) => `Ready — ${n} plots`,
    err_lat_range: "Latitude outside Peru range",
    err_lon_range: "Longitude outside Peru range",
    err_enter_coords: "⚠ Please enter Latitude and Longitude first.",
    err_outside_forest_autofill: "⚠ Point is outside the forest area — autofill unavailable.",
    err_outside_forest_warn: "⚠ Selected point is outside the forest area — stand values set to zero.",
    ok_autofill: (km) => `✅ Initial stand autofilled from closest plot (~${km} km from entered location).`,
    err_no_coords: "Enter a latitude and longitude first.", err_outside_peru: "Coordinates are outside Peru's range.",
    running: "Running…", err_sim: "⚠ Simulation Error",
    chart_year: "Year", tph_chart_label: "Total Trees/ha", tph_y: "Trees / ha",
    sec_tph_chart: "Total Trees per Hectare over Time",
    sec_tph_table: "Annual Trees per Hectare — by DBH Class",
    th_year: "Year", th_total_tph: "Total TPH", th_harv_tph: "Harvested TPH", th_harvest: "Harvest",
    ba_chart_label: "Total Basal Area (m²/ha)", ba_y: "Basal Area (m²/ha)",
    sec_ba_chart: "Total Basal Area over Time (m²/ha)", sec_ba_table: "Annual Total Basal Area",
    th_ba: "Total BA (m²/ha)",
    agb_chart_label: "Total AGB (Mg/ha)", agb_y: "AGB (Mg/ha)",
    sec_agb_chart: "Total Above-Ground Biomass over Time (Mg/ha)", sec_agb_table: "Annual Total Above-Ground Biomass",
    th_agb: (gec) => `Total AGB (Mg/ha) — GEC ${gec}`,
    th_change: "Change from Prev Year", th_pct: "% Change",
    sec_s1_chart: "Shannon Index (S1) — H'", sec_s2_chart: "Simpson Index (S2) — D",
    sec_div_table: "Annual Diversity Indices — S1 (Shannon) & S2 (Simpson)",
    s1_label: "Shannon Index S1 (H')", s1_y: "Shannon H'",
    s2_label: "Simpson Index S2 (D)", s2_y: "Simpson D",
    th_s1: "Shannon S1 (H')", th_s2: "Simpson S2 (D)",
    btn_dl: "⬇ Download CSV",
    logo_alt: "MatrixPro Peru logo",
    map_osm: "OpenStreetMap", map_satellite: "Satellite (Esri)",
    country: "Peru",
    err_load_data: (err) =>
      `Could not load data files:\n\n${err}\n\nMake sure perudata.csv and the three model_*.json files are in src-tauri/data/.`,
    csv_year: "Year", csv_total_tph: "Total_TPH", csv_harv_prefix: "Harv_",
    csv_total_harvested: "Total_Harvested", csv_harvest_year: "Harvest_Year",
    csv_total_ba: "Total_BA_m2ha", csv_total_agb: "Total_AGB_Mgha",
    csv_shannon: "Shannon_S1", csv_simpson: "Simpson_S2",
    csv_file_tph: "tph_results", csv_file_ba: "ba_results",
    csv_file_agb: "agb_results", csv_file_div: "diversity_results",
    // Volume & Economics
    sub_vol: "🪵 Volume", sub_econ: "💰 Economics",
    sec_econ: " Economic Parameters",
    econ_placeholder: "⚠ Default values are placeholders pending data from the Peruvian partners. Volume and economic results are illustrative only.",
    econ_unavailable: (e) => `⚠ Economic parameters unavailable: ${e}`,
    btn_econ_default: "↺ Use Default Values", btn_econ_clear: "⟲ Clear Values",
    lbl_currency: "Currency", lbl_rate: "Interest Rate (%)",
    lbl_reentry: (c) => `Re-entry Cost (${perUnit(c, "ha")})`,
    lbl_extraction: (c) => `Extraction Cost (${perUnit(c, "m³")})`,
    lbl_min_dbh: "Minimum Cutting DBH",
    lbl_terminal: "Include standing timber value at the end of the horizon",
    th_vol_tree: "Vol./Tree (m³)", th_price: (c) => `Price (${perUnit(c, "m³")})`,
    econ_vol_note: (z) => `Volume per tree: ${z}. Classes below the minimum cutting DBH (dimmed) are cut but not sold.`,
    econ_zone: (z) => `ecozone ${z}`,
    econ_zone_default: (z) => `ecozone ${z} has no curve of its own — default curve used`,
    econ_zone_unknown: "default curve (the ecozone is known after autofill or a run)",
    econ_missing: (l) => `Complete or correct the economic parameters to see results: ${l}.`,
    econ_prices_of: (l) => `prices for ${l}`,
    econ_no_harvest: "No harvests in this simulation — adjust Year of First Harvest or Cutting Cycle.",
    kpi_npv: "Total NPV", kpi_revenue: "Revenue (nominal)", kpi_costs: "Costs (nominal)",
    kpi_vol_sold: "Volume Sold (m³/ha)", kpi_sales: "Harvests with Sales",
    kpi_terminal: "PV of Standing Value at End",
    sec_npv_chart: (c) => `Cumulative Net Present Value (${perUnit(c, "ha")})`,
    npv_label: (c) => `Cumulative NPV (${perUnit(c, "ha")})`, npv_y: (c) => `NPV (${perUnit(c, "ha")})`,
    sec_net_chart: (c) => `Net Income per Harvest (${perUnit(c, "ha")})`,
    net_label: (c) => `Net income (${perUnit(c, "ha")})`,
    sec_econ_table: "Harvest Log",
    th_vol_cut: "Vol. Cut (m³/ha)", th_vol_sold: "Vol. Sold (m³/ha)",
    th_revenue: (c) => `Revenue (${perUnit(c, "ha")})`, th_costs: (c) => `Costs (${perUnit(c, "ha")})`,
    th_net: (c) => `Net (${perUnit(c, "ha")})`, th_pv: (c) => `PV (${perUnit(c, "ha")})`, th_cum_npv: (c) => `Cum. NPV (${perUnit(c, "ha")})`,
    th_terminal_row: (y) => `Standing value, year ${y}`,
    econ_formula: (r) => `PV = net / (1 + ${r}%)^year. Costs = re-entry + extraction × volume sold; a harvest that sells nothing costs nothing.`,
    sec_vol_chart: "Total Standing Volume over Time (m³/ha)", sec_vol_table: "Annual Total Standing Volume",
    vol_chart_label: "Standing volume (m³/ha)", vol_y: "Volume (m³/ha)",
    th_vol: (z) => `Total Volume (m³/ha) — GEC ${z}`,
    vol_note: "Stem volume = trees/ha × volume per tree from economics.json, all DBH classes.",
    csv_file_vol: "volume_results", csv_file_econ: "economics_results",
    csv_total_vol: "Total_Vol_m3ha", csv_vol_cut: "Vol_Cut_m3ha", csv_vol_sold: "Vol_Sold_m3ha",
    csv_revenue: "Revenue", csv_costs: "Costs", csv_net: "Net", csv_pv: "PV", csv_cum_npv: "Cum_NPV",
    csv_param: "Parameter", csv_value: "Value", csv_terminal: "Standing_value_at_end",
    csv_p_currency: "Currency", csv_p_rate: "Interest_rate_pct", csv_p_reentry: "Reentry_cost_per_ha",
    csv_p_extraction: "Extraction_cost_per_m3", csv_p_min_dbh: "Min_cutting_DBH_cm",
    csv_p_terminal: "Includes_standing_value", csv_p_placeholder: "Defaults_are_placeholders",
    csv_p_price: "Price_per_m3_", csv_p_vol: "Vol_per_tree_m3_", csv_npv: "Total_NPV",
    // Stand View
    sub_stand: "🎬 Stand View",
    sv_title: "Simulated Stand over Time", sv_empty: "Run a simulation to see the stand.",
    sv_loading: "Loading tree images…", sv_png: "⬇ Save PNG", sv_gif: "⬇ Export GIF",
    sv_play: "▶ Play", sv_pause: "⏸ Pause", sv_play_tip: "Play / pause (space)",
    sv_first: "First year", sv_prev: "Previous year", sv_next: "Next year", sv_year: (y) => `Year ${y}`,
    sv_view: "View", sv_persp: "Perspective", sv_profile: "Profile", sv_overhead: "Overhead",
    sv_plot: "Plot", sv_speed: "Speed", sv_rate: (v) => `${v} yr/s`,
    sv_gifw: "GIF width", sv_gifn: "GIF frames", sv_upto: (n) => `up to ~${n}`, sv_every: "every year",
    sv_loop: "Loop", sv_snags: "Standing dead", sv_stumps: "Stumps",
    sv_layout: "🎲 New layout", sv_layout_tip: "New random tree positions", sv_reset: "Reset view",
    sv_aria: "Animated view of the simulated stand",
    sv_note: "Perspective view: drag to orbit, wheel to zoom. Each tree drawn is one tree on the plot: in every year the count in each DBH class equals the simulated trees/ha × plot area, rounded. Upgrowth, deaths, recruits and cut trees follow the model's own rates.",
    sv_note_generic: "Positions, crown shapes and tree heights are not model outputs and are illustrative.",
    sv_note_genus: (n, p, k) => `The model does not simulate species: each tree is given a genus from its observed frequency by ecozone and DBH class in the inventory (${n} trees, ${p} plots; ${k}% of trees are drawn by genus, the rest with generic shapes). The genus mix does not respond to harvest or time. Heights follow the inventory medians; positions, crown shapes and crown widths are illustrative.`,
    sv_shapes: "Shapes", sv_by_genus: "By genus", sv_generic: "Generic",
    sv_illustrative_genus: "Positions, genera and crowns are illustrative.",
    sv_cap_persp: (s) => `Plot ${s} × ${s} m · corner poles banded every 10 m`,
    sv_cap_profile: (s, d) => `Profile of a ${s} × ${d} m strip through the plot centre`,
    sv_cap_overhead: "Crowns from above, coloured by DBH class · orange = stump, grey = standing dead",
    sv_of: (n) => `of ${n}`, sv_harvest: (n) => `Harvest: ${n} trees/ha cut`,
    sv_trees: "Trees", sv_ba: "Basal area", sv_agb: "Biomass (AGB)",
    sv_recruited: "Recruited this year", sv_died: "Died this year",
    sv_dist: "Trees/ha by DBH class (cm)", sv_sqrt: "√ scale",
    sv_legend: "light tick = target stand, orange = cut this year",
    sv_map: "Overhead", sv_trace: "Basal area (m²/ha)",
    sv_illustrative: "Positions, crown shapes and heights are illustrative.",
    sv_sprites_for: (z) => ` (images for ${z})`,
    sv_zones: { SA_11: "Tropical rainforest", SA_13: "Tropical dry forest", SA_16: "Tropical mountain system" },
    sv_encoding: (k) => `✕ Cancel (${k}%)`, sv_mp4: "⬇ Export video", sv_vidw: "Video size",
    sv_ready: (t, f, m) => `${t} ready: ${f} frames, ${m}. Choose where to save it…`,
    sv_saved_mp4: (p, s, m) => `Saved ${p} (${s} s, ${m})`, sv_stopped: "Export cancelled.",
    sv_faster: (v) => `Speed raised to ${v} yr/s to stay under 3 minutes.`,
    sv_err_video: "this computer cannot encode H.264 video; use the GIF",
    sv_saved: (p) => `Saved ${p}`, sv_saved_gif: (p, f, m) => `Saved ${p} (${f} frames, ${m})`,
    sv_cancelled: "Save cancelled.", sv_failed: (e) => `Export failed: ${e}`,
    sv_restarted: "a new simulation was started",
    sv_err_manifest: "assets/trees/manifest.json not found", sv_err_sprite: (f) => `cannot load image ${f}`,
    sv_err_zone: (z) => `no tree images for ecozone ${z}`,
    sv_file_gif: "stand_simulation", sv_file_png: "stand_year",
  }
};

let LANG = localStorage.getItem("mp_lang") || "es";
const t = (key) => T[LANG][key] || key;

// Map English backend error strings (Rust) to the active UI language.
function translateErr(err) {
  const s = String(err);
  const rules = [
    [/^Data not loaded yet$/, () => LANG === "es" ? "Los datos aún no se han cargado" : s],
    [/^No valid LAT\/LON rows in perudata\.csv$/, () => LANG === "es" ? "No hay filas válidas de LAT/LON en perudata.csv" : s],
    [/^Matched plot has no GEC value$/, () => LANG === "es" ? "La parcela coincidente no tiene valor GEC" : s],
    [/^Model requires 'D' but none was supplied$/, () => LANG === "es" ? "El modelo requiere 'D' pero no se proporcionó ninguno" : s],
    [/^Could not find '(.+)'\. Place it in src-tauri\/data\/ \(or next to the app\)\.$/,
      (m) => LANG === "es"
        ? `No se encontró '${m[1]}'. Colóquelo en src-tauri/data/ (o junto a la aplicación).`
        : s],
    [/^Cannot open perudata\.csv: (.+)$/,
      (m) => LANG === "es" ? `No se puede abrir perudata.csv: ${m[1]}` : s],
    [/^Cannot read CSV header: (.+)$/,
      (m) => LANG === "es" ? `No se puede leer el encabezado del CSV: ${m[1]}` : s],
    [/^perudata\.csv has no latitude column \(looked for LAT\/Latitude\/lat\/Y\)\. \s*Columns present: (.+)$/,
      (m) => LANG === "es"
        ? `perudata.csv no tiene columna de latitud (se buscó LAT/Latitude/lat/Y). Columnas presentes: ${m[1]}`
        : s],
    [/^perudata\.csv has no longitude column \(looked for LON\/Longitude\/lon\/lng\/X\)\. \s*Columns present: (.+)$/,
      (m) => LANG === "es"
        ? `perudata.csv no tiene columna de longitud (se buscó LON/Longitude/lon/lng/X). Columnas presentes: ${m[1]}`
        : s],
    [/^Cannot read model '(.+)': (.+)$/,
      (m) => LANG === "es" ? `No se puede leer el modelo '${m[1]}': ${m[2]}` : s],
    [/^Cannot parse model '(.+)': (.+)$/,
      (m) => LANG === "es" ? `No se puede interpretar el modelo '${m[1]}': ${m[2]}` : s],
    [/^Model '(.+)' contains no trees$/,
      (m) => LANG === "es" ? `El modelo '${m[1]}' no contiene árboles` : s],
    [/^GEC '(.+)' not found\. Available: (.+)$/,
      (m) => LANG === "es" ? `GEC '${m[1]}' no encontrado. Disponibles: ${m[2]}` : s],
    [/^Covariate '(.+)' is required by a model but was not found \(or not numeric\) in the matched perudata row\.$/,
      (m) => LANG === "es"
        ? `La covariable '${m[1]}' es requerida por un modelo pero no se encontró (o no es numérica) en la fila coincidente de perudata.`
        : s],
    [/^Cannot read economics\.json: (.+)$/,
      (m) => LANG === "es" ? `No se puede leer economics.json: ${m[1]}` : s],
    [/^Cannot parse economics\.json: (.+)$/,
      (m) => LANG === "es" ? `No se puede interpretar economics.json: ${m[1]}` : s],
    [/^Invalid save path: (.+)$/,
      (m) => LANG === "es" ? `Ruta de guardado no válida: ${m[1]}` : s],
    [/^Write failed: (.+)$/,
      (m) => LANG === "es" ? `Error al escribir: ${m[1]}` : s],
  ];
  for (const [re, fn] of rules) {
    const m = s.match(re);
    if (m) return fn(m);
  }
  return s;
}

function showSimError(err) {
  LAST_SIM_ERR = err;
  document.getElementById("sub-tph").innerHTML =
    `<div class="card card-accent-red" style="border-left:3px solid #f87171;">
       <div class="sec-hdr" style="color:#f87171;">${t("err_sim")}</div>
       <div class="sim-error-box">${translateErr(err)}</div></div>`;
}

async function setWindowTitle() {
  const title = "MatrixPro Peru — " + t("title_sub");
  document.title = title;
  try {
    const tw = window.__TAURI__ && (window.__TAURI__.webviewWindow || window.__TAURI__.window);
    if (tw) {
      const get = tw.getCurrentWebviewWindow || tw.getCurrentWindow;
      if (get) await get().setTitle(title);
    }
  } catch (_) { /* native title stays at the config default */ }
}

let APP_STATUS = "loading", APP_PLOTS = 0;

function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const val = T[LANG][el.dataset.i18n];
    if (val !== undefined) el.innerHTML = val;
  });
  const logo = document.querySelector(".title-logo");
  if (logo) logo.alt = t("logo_alt");
  setWindowTitle();
  // status text
  const st = document.getElementById("status_text");
  if (APP_STATUS === "ready") st.textContent = T[LANG].ready(APP_PLOTS);
  else if (APP_STATUS === "error") st.textContent = t("data_error");
  else st.textContent = t("loading");
  // lang button active states
  document.getElementById("lang_es").classList.toggle("active", LANG === "es");
  document.getElementById("lang_en").classList.toggle("active", LANG === "en");
  refreshLayerControl();
  refreshEconInputs();
  // re-render output if a simulation result exists
  if (SIM) renderAll();
  else if (LAST_SIM_ERR) showSimError(LAST_SIM_ERR);
  StandView.relabel();
}

const DBH_CLASSES = ["10-15","15-20","20-25","25-30","30-35","35-40","40-45",
  "45-50","50-55","55-60","60-65","65-70",">=70"];
const N_DBH = 13;

let SIM = null;        // last SimResult
let LAST_SIM_ERR = null;
let NEAREST = null;    // last find_nearest result (for "Get Input Data")
let depLayer = null;   // Leaflet GeoJSON layer
let depFeatures = null;// raw GeoJSON features for point-in-polygon
let marker = null;
let IS_FOREST = true;  // tracks whether the current point is inside the forest mask
let map = null;
let osmLayer = null, imageryLayer = null, layerControl = null;

// ── Build the 13-row stand-state input tables ──────────────────────────────
function buildStandTables() {
  const mk = (prefix) =>
    DBH_CLASSES.map((cl, i) =>
      `<tr><td class="dbh-lbl-cell">${cl} cm</td>
       <td><input type="number" id="${prefix}_${i+1}" value="0" min="0" step="0.1"></td></tr>`
    ).join("");
  document.getElementById("init_tbody").innerHTML = mk("init");
  document.getElementById("tgt_tbody").innerHTML = mk("tgt");
}

function readVec(prefix) {
  const v = [];
  for (let i = 1; i <= N_DBH; i++) {
    const el = document.getElementById(`${prefix}_${i}`);
    const n = parseFloat(el.value);
    v.push(isNaN(n) ? 0 : n);
  }
  return v;
}
function setInit(i, val) {
  const el = document.getElementById(`init_${i}`);
  if (el) el.value = val;
  if (tgtMode === "copy") { const t = document.getElementById(`tgt_${i}`); if (t) t.value = val; }
}

// ── Tabs ────────────────────────────────────────────────────────────────────
document.querySelectorAll(".tab-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".tab-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  const t = b.dataset.tab;
  document.getElementById("tab-input").classList.toggle("hidden", t !== "input");
  document.getElementById("tab-output").classList.toggle("hidden", t !== "output");
}));
document.querySelectorAll(".subtab-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".subtab-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  ["tph","ba","agb","vol","econ","div","stand"].forEach(s =>
    document.getElementById(`sub-${s}`).classList.toggle("hidden", s !== b.dataset.sub));
}));

// ── Language switcher ────────────────────────────────────────────────────────
["es", "en"].forEach(lang =>
  document.getElementById(`lang_${lang}`).addEventListener("click", () => {
    LANG = lang;
    localStorage.setItem("mp_lang", lang);
    applyLang();
  })
);

// ── Init / Target mode toggles ──────────────────────────────────────────────
let initMode = "manual", tgtMode = "manual";
function styleToggle(btn, active, accent) {
  if (active) {
    btn.style.background = accent;
    btn.style.color = "#FAF4D3";
  } else {
    btn.style.background = "";
    btn.style.color = "";
  }
}
function setInitMode(mode) {
  initMode = mode;
  styleToggle(document.getElementById("init_opt_manual"), mode === "manual", "linear-gradient(135deg,#836B00,#5C4C00)");
  styleToggle(document.getElementById("init_opt_autofill"), mode === "autofill", "linear-gradient(135deg,#005550,#003330)");
  const inputs = document.querySelectorAll("#init_tbody input");
  inputs.forEach(el => { el.disabled = false; el.style.opacity = "1"; });
  if (mode === "autofill") autofill();
}
function setTgtMode(mode) {
  tgtMode = mode;
  styleToggle(document.getElementById("tgt_opt_manual"), mode === "manual", "linear-gradient(135deg,#005550,#003330)");
  styleToggle(document.getElementById("tgt_opt_copy"), mode === "copy", "linear-gradient(135deg,#005550,#003330)");
  const inputs = document.querySelectorAll("#tgt_tbody input");
  if (mode === "copy") {
    for (let i = 1; i <= N_DBH; i++) {
      const s = document.getElementById(`init_${i}`), d = document.getElementById(`tgt_${i}`);
      if (d) d.value = s ? s.value : 0;
      if (d) {
        d.disabled = true;
        d.style.opacity = "0.55";
        d.style.background = "rgba(34,197,94,0.07)";
      }
    }
  } else {
    inputs.forEach(el => { el.disabled = false; el.style.opacity = "1"; el.style.background = ""; });
  }
}
document.querySelectorAll("#init_opt_manual,#init_opt_autofill").forEach(b =>
  b.addEventListener("click", () => setInitMode(b.dataset.mode)));
document.querySelectorAll("#tgt_opt_manual,#tgt_opt_copy").forEach(b =>
  b.addEventListener("click", () => setTgtMode(b.dataset.mode)));

// Live-sync init -> tgt while in "copy" mode.
document.addEventListener("input", (e) => {
  if (tgtMode === "copy" && e.target.id && e.target.id.startsWith("init_")) {
    const idx = e.target.id.replace("init_", "");
    const d = document.getElementById(`tgt_${idx}`);
    if (d) d.value = e.target.value;
  }
});

// ── Coordinate validation + department badge ────────────────────────────────
function validateCoords() {
  const lat = parseFloat(document.getElementById("lat").value);
  const lon = parseFloat(document.getElementById("lon").value);
  const msgs = [];
  if (!isNaN(lat) && (lat < -18.35 || lat > -0.03)) msgs.push(t("err_lat_range"));
  if (!isNaN(lon) && (lon < -81.33 || lon > -68.65)) msgs.push(t("err_lon_range"));
  document.getElementById("coord_val_msg").innerHTML =
    msgs.length ? `<div class="val-error">${msgs.join(" · ")}</div>` : "";
  updateDeptBadge(lat, lon);
  document.getElementById("run_btn").disabled = false;
}
["lat","lon"].forEach(id => document.getElementById(id).addEventListener("input", validateCoords));

// ── Forest mask check ────────────────────────────────────────────────────────
async function checkForestAndWarn(lat, lon) {
  const el = document.getElementById("forest_warn_msg");
  if (isNaN(lat) || isNaN(lon)) { el.innerHTML = ""; IS_FOREST = true; return; }
  try {
    IS_FOREST = await invoke("check_forest", { lat, lon });
  } catch (_) {
    IS_FOREST = true; // fail open if mask not loaded
  }
  if (!IS_FOREST) {
    el.innerHTML = `<div class="forest-warn">${t("err_outside_forest_warn")}</div>`;
    zeroInitialAndTarget();
  } else {
    el.innerHTML = "";
  }
}

let _forestCheckTimer = null;
function scheduleForestCheck() {
  clearTimeout(_forestCheckTimer);
  _forestCheckTimer = setTimeout(() => {
    const lat = parseFloat(document.getElementById("lat").value);
    const lon = parseFloat(document.getElementById("lon").value);
    checkForestAndWarn(lat, lon);
  }, 600);
}
["lat","lon"].forEach(id => document.getElementById(id).addEventListener("input", scheduleForestCheck));

// Point-in-polygon (ray casting) over a [lon,lat] ring.
function pointInRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    const hit = ((yi > lat) !== (yj > lat)) &&
                (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi);
    if (hit) inside = !inside;
  }
  return inside;
}
function pointInPolygon(lon, lat, polygon) {
  let inside = false;
  for (const ring of polygon) {
    if (pointInRing(lon, lat, ring)) inside = !inside;
  }
  return inside;
}
function featureContainsPoint(f, lon, lat) {
  const g = f.geometry;
  if (!g) return false;
  if (g.type === "Polygon") {
    return pointInPolygon(lon, lat, g.coordinates);
  }
  if (g.type === "MultiPolygon") {
    for (const polygon of g.coordinates) {
      if (pointInPolygon(lon, lat, polygon)) return true;
    }
  }
  return false;
}
function deptAt(lon, lat) {
  if (!depFeatures) return null;
  for (const f of depFeatures) {
    if (featureContainsPoint(f, lon, lat)) {
      return f.properties && (f.properties.name || f.properties.NAME || f.properties.shapeName) || t("country");
    }
  }
  return null;
}
function updateDeptBadge(lat, lon) {
  const el = document.getElementById("dept_badge");
  if (isNaN(lat) || isNaN(lon)) { el.innerHTML = ""; return; }
  const d = deptAt(lon, lat);
  el.innerHTML = d ? `<div class="dept-badge">📍 ${d}</div>` : "";
}

function refreshLayerControl() {
  if (!map || !osmLayer || !imageryLayer) return;
  const selected = map.hasLayer(imageryLayer) ? imageryLayer : osmLayer;
  if (layerControl) map.removeControl(layerControl);
  const baseMaps = {};
  baseMaps[t("map_osm")] = osmLayer;
  baseMaps[t("map_satellite")] = imageryLayer;
  layerControl = L.control.layers(baseMaps, null, { collapsed: false }).addTo(map);
  if (!map.hasLayer(selected)) selected.addTo(map);
}
function initMap() {
  map = L.map("map", {
    zoomControl: true,
    attributionControl: true,
    maxBounds: [[-18.35, -81.33], [-0.03, -68.65]],
    maxBoundsViscosity: 1.0,
    minZoom: 4
  }).setView([-9.5, -75.0], 5);

  // Basemap layers
  osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  });
  imageryLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 19,
    attribution: 'Imagery &copy; Esri'
  });

  // (Mapbox removed — only OpenStreetMap and Esri Satellite are available)

  // Default basemap
  osmLayer.addTo(map);
  refreshLayerControl();

  // Optional department polygons (place peru_departments.geojson next to index.html)
  fetch("peru_departments.geojson").then(r => r.ok ? r.json() : null).then(gj => {
    if (!gj) return;
    depFeatures = gj.features || [];
    depLayer = L.geoJSON(gj, {
      interactive: false,
      style: { fillOpacity: 0, color: "#7d6038", weight: 1.3, opacity: 0.9 }
    }).addTo(map);

    // Create a world-mask polygon with a hole for Peru so only Peru shows through.
    try {
      if (depFeatures && depFeatures.length) {
        // Outer world rectangle (lat,lng)
        const outer = [[90, -180], [90, 180], [-90, 180], [-90, -180], [90, -180]];
        const holes = [];
        for (const f of depFeatures) {
          const g = f.geometry; if (!g) continue;
          const polys = g.type === 'Polygon' ? [g.coordinates] : (g.type === 'MultiPolygon' ? g.coordinates : []);
          for (const poly of polys) {
            // poly[0] is the outer ring; convert [lon,lat] -> [lat,lon]
            const ring = poly[0].map(c => [c[1], c[0]]);
            holes.push(ring);
          }
        }
        if (holes.length) {
          // Create a pane above tile layers so mask fully hides outside-Peru tiles
          map.createPane('maskPane');
          map.getPane('maskPane').style.zIndex = 650;
          map.getPane('maskPane').style.pointerEvents = 'none';
          const mask = L.polygon([outer, ...holes], {
            pane: 'maskPane',
            color: '#0A1416', fillColor: '#0A1416', fillOpacity: 1, weight: 0, interactive: false
          }).addTo(map);
        }
      }
    } catch (e) { console.warn('Creating Peru mask failed', e); }
  }).catch(() => {});

  map.on("click", (e) => {
    const lat = Math.round(e.latlng.lat * 1e4) / 1e4;
    const lon = Math.round(e.latlng.lng * 1e4) / 1e4;
    document.getElementById("lat").value = lat;
    document.getElementById("lon").value = lon;
    validateCoords();
    placeMarker(lat, lon, "#D1AC00");
    checkForestAndWarn(lat, lon);
  });
}
function placeMarker(lat, lon, color) {
  if (marker) map.removeLayer(marker);
  marker = L.circleMarker([lat, lon], {
    radius: 8, color: "#0C1618", weight: 2, fillColor: color, fillOpacity: 0.92
  }).addTo(map);
}

function zeroStandValues(prefix) {
  for (let i = 1; i <= N_DBH; i++) {
    const el = document.getElementById(`${prefix}_${i}`);
    if (el) el.value = 0;
  }
}

function zeroInitialAndTarget() {
  zeroStandValues("init");
  if (tgtMode === "copy") {
    zeroStandValues("tgt");
  }
}

// ── Autofill from nearest plot ──────────────────────────────────────────────
async function autofill() {
  const lat = parseFloat(document.getElementById("lat").value);
  const lon = parseFloat(document.getElementById("lon").value);
  const msg = document.getElementById("autofill_msg");
  if (isNaN(lat) || isNaN(lon)) {
    msg.innerHTML = `<div class="autofill-err">${t("err_enter_coords")}</div>`;
    return;
  }
  await checkForestAndWarn(lat, lon);
  if (!IS_FOREST) {
    msg.innerHTML = `<div class="autofill-err">${t("err_outside_forest_autofill")}</div>`;
    return;
  }
  try {
    const r = await invoke("find_nearest", { lat, lon });
    NEAREST = r;
    for (let i = 0; i < N_DBH; i++) setInit(i + 1, r.dbh[i]);
    msg.innerHTML = `<div class="autofill-ok">${T[LANG].ok_autofill(r.dist_km)}</div>`;
    ECON_GEC = r.gec;
    refreshEconInputs();   // ecozone now known: show its volume per tree
  } catch (err) {
    msg.innerHTML = `<div class="autofill-err">⚠ ${translateErr(err)}</div>`;
  }
}

// ── Run simulation ──────────────────────────────────────────────────────────
document.getElementById("run_btn").addEventListener("click", async () => {
  const lat = parseFloat(document.getElementById("lat").value);
  const lon = parseFloat(document.getElementById("lon").value);
  if (isNaN(lat) || isNaN(lon)) { alert(t("err_no_coords")); return; }
  if (lat < -18.35 || lat > -0.03 || lon < -81.33 || lon > -68.65) {
    alert(t("err_outside_peru")); return;
  }
  StandView.clear();
  // Switch to output tab, show running state.
  document.querySelector('.tab-btn[data-tab="output"]').click();
  document.getElementById("sub-tph").innerHTML =
    `<div class="out-empty"><div style="font-size:36px;">⏳</div>
     <p style="font-size:15px;font-weight:600;color:#D1AC00;">${t("running")}</p></div>`;
  placeMarker(lat, lon, "#F6BE9A");

  const params = {
    lat, lon,
    init_v: readVec("init"),
    tgt_v: readVec("tgt"),
    sim_length: parseInt(document.getElementById("sim_length").value) || 50,
    first_harvest: parseInt(document.getElementById("first_harvest").value) || 1,
    cutting_cycle: parseInt(document.getElementById("cutting_cycle").value) || 5,
  };
  try {
    SIM = await invoke("run_sim", { params });
    LAST_SIM_ERR = null;
    ECON_GEC = SIM.gec;
    refreshEconInputs();
    renderAll();
    StandView.load(SIM);   // not in renderAll: a language switch must not restart it
  } catch (err) {
    showSimError(err);
  }
});

// ── Rendering helpers ────────────────────────────────────────────────────────
const rowSum = (m, r) => m[r].reduce((a, b) => a + b, 0);
const fmt = (x, d) => Number(x).toFixed(d);

const CHART_GRID = "rgba(26,58,56,0.9)";
const CHART_TEXT = "rgba(250,244,211,0.45)";
const CHART_TITLE_COLOR = "#F6BE9A";
const CHART_HARVEST_LINE = "rgba(246,190,154,0.55)";

// opts.stepped: draw a step line (values that only change on harvest years).
function lineChart(canvasId, label, yLabel, years, values, harvestYears, color, opts = {}) {
  const bg = color.replace("1)", "0.10)");
  const anns = {};
  harvestYears.forEach((y, i) => {
    anns["h" + i] = { type: "line", scaleID: "x", value: y,
      borderColor: CHART_HARVEST_LINE, borderWidth: 1.5, borderDash: [5, 4] };
  });
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  return new Chart(ctx.getContext("2d"), {
    type: "line",
    data: { labels: years, datasets: [{ label, data: values, borderColor: color,
      backgroundColor: bg, borderWidth: 2, pointRadius: 0, fill: true,
      tension: opts.stepped ? 0 : 0.35, stepped: opts.stepped ? "after" : false }] },
    options: {
      responsive: true, maintainAspectRatio: true,
      plugins: {
        legend: { labels: { color: CHART_TITLE_COLOR, font: { size: 11.5 }, boxWidth: 14 } },
        annotation: { annotations: anns }
      },
      scales: {
        x: {
          title: { display: true, text: t("chart_year"), font: { size: 11 }, color: CHART_TEXT },
          ticks: { font: { size: 10 }, maxTicksLimit: 15, color: CHART_TEXT },
          grid: { color: CHART_GRID },
          border: { color: CHART_GRID }
        },
        y: {
          title: { display: true, text: yLabel, font: { size: 11 }, color: CHART_TEXT },
          ticks: { font: { size: 10 }, color: CHART_TEXT },
          grid: { color: CHART_GRID },
          border: { color: CHART_GRID }
        }
      }
    }
  });
}

function harvestMark(isH) {
  return isH ? `<span style="color:#F6BE9A;font-weight:700;">✂</span>` : "—";
}

function renderAll() {
  const s = SIM, years = [...Array(s.sim_l + 1).keys()];
  const hy = s.harvest_years;
  const isH = (y) => hy.includes(y);

  // ── TPH ────────────────────────────────────────────────────────────────
  const totalTph = years.map(y => rowSum(s.tph_mat, y));
  const totalHarv = years.map(y => rowSum(s.harv_mat, y));
  let h = `<div class="card card-accent-left">
      <div class="sec-hdr"><span class="hdr-icon">📈</span>&nbsp;${t("sec_tph_chart")}
        <span style="margin-left:auto;"><button class="btn-dl" onclick="downloadCsv('tph')">${t("btn_dl")}</button></span></div>
      <canvas id="c_tph"></canvas></div>
    <div class="card card-accent-left">
      <div class="sec-hdr"><span class="hdr-icon">📋</span> ${t("sec_tph_table")}</div>
      <div style="overflow-x:auto;max-height:420px;overflow-y:auto;">
      <table class="res-table"><thead><tr><th>${t("th_year")}</th>` +
      DBH_CLASSES.map(c => `<th>${c} cm</th>`).join("") +
      `<th>${t("th_total_tph")}</th><th>${t("th_harv_tph")}</th><th>${t("th_harvest")}</th></tr></thead><tbody>` +
      years.map(y => `<tr class="${isH(y) ? "harvest-row" : ""}"><td>${t("th_year")} ${y}</td>` +
        s.tph_mat[y].map(v => `<td>${fmt(v,1)}</td>`).join("") +
        `<td style="font-weight:700;">${fmt(totalTph[y],1)}</td>` +
        `<td style="color:#F6BE9A;font-weight:600;">${fmt(totalHarv[y],1)}</td>` +
        `<td>${harvestMark(isH(y))}</td></tr>`).join("") +
      `</tbody></table></div></div>`;
  document.getElementById("sub-tph").innerHTML = h;
  lineChart("c_tph", t("tph_chart_label"), t("tph_y"), years, totalTph, hy, "rgba(209,172,0,1)");

  // ── Basal area ──────────────────────────────────────────────────────────
  const totalBa = years.map(y => rowSum(s.ba_mat, y));
  document.getElementById("sub-ba").innerHTML = deltaTable(
    "ba", "📐", t("sec_ba_chart"), t("sec_ba_table"),
    "card-accent-purple", years, totalBa, hy, 4, t("th_ba"));
  lineChart("c_ba", t("ba_chart_label"), t("ba_y"), years, totalBa, hy, "rgba(246,190,154,1)");

  // ── Biomass ─────────────────────────────────────────────────────────────
  const totalAgb = years.map(y => rowSum(s.agb_mat, y));
  document.getElementById("sub-agb").innerHTML = deltaTable(
    "agb", "🌿", t("sec_agb_chart"), t("sec_agb_table"),
    "card-accent-green", years, totalAgb, hy, 3, T[LANG].th_agb(s.gec));
  lineChart("c_agb", t("agb_chart_label"), t("agb_y"), years, totalAgb, hy, "rgba(0,197,185,1)");

  // ── Diversity ────────────────────────────────────────────────────────────
  let dv = `<div class="card card-accent-left">
      <div class="sec-hdr"><span class="hdr-icon">📈</span> ${t("sec_s1_chart")}
        <span style="margin-left:auto;"><button class="btn-dl" onclick="downloadCsv('div')">${t("btn_dl")}</button></span></div>
      <canvas id="c_s1"></canvas></div>
    <div class="card card-accent-purple">
      <div class="sec-hdr"><span class="hdr-icon">📉</span> ${t("sec_s2_chart")}</div>
      <canvas id="c_s2"></canvas></div>
    <div class="card card-accent-orange">
      <div class="sec-hdr"><span class="hdr-icon">📋</span> ${t("sec_div_table")}</div>
      <div style="overflow-x:auto;max-height:460px;overflow-y:auto;">
      <table class="res-table"><thead><tr><th>${t("th_year")}</th><th>${t("th_s1")}</th><th>${t("th_s2")}</th><th>${t("th_harvest")}</th></tr></thead><tbody>` +
      years.map(y => `<tr class="${isH(y) ? "harvest-row" : ""}"><td>${t("th_year")} ${y}</td>` +
        `<td>${fmt(s.s1_vec[y],5)}</td><td>${fmt(s.s2_vec[y],5)}</td><td>${harvestMark(isH(y))}</td></tr>`).join("") +
      `</tbody></table></div></div>`;
  document.getElementById("sub-div").innerHTML = dv;
  lineChart("c_s1", t("s1_label"), t("s1_y"), years, s.s1_vec, hy, "rgba(209,172,0,1)");
  lineChart("c_s2", t("s2_label"), t("s2_y"), years, s.s2_vec, hy, "rgba(246,190,154,1)");

  // ── Volume & Economics (always with the run's own ecozone, SIM.gec) ─────
  renderVolume();
  renderEcon();
}

// A "total + change + % change" table (basal area / biomass share this shape).
function deltaTable(key, icon, chartTitle, tableTitle, accent, years, total, hy, digits, yLabel) {
  const isH = (y) => hy.includes(y);
  let rows = years.map(y => {
    const prev = y === 0 ? NaN : total[y - 1];
    const chg = y === 0 ? NaN : total[y] - prev;
    const pct = (y === 0 || isNaN(prev) || prev === 0) ? NaN : Math.round((total[y] - prev) / prev * 1e4) / 100;
    const col = (isNaN(chg) || chg >= 0) ? "#00C5B8" : "#E07878";
    return `<tr class="${isH(y) ? "harvest-row" : ""}"><td>${t("th_year")} ${y}</td>
      <td>${fmt(total[y], digits)}</td>
      <td style="color:${col};font-weight:600;">${isNaN(chg) ? "—" : (chg >= 0 ? "+" : "") + fmt(chg, digits)}</td>
      <td style="color:${col};">${isNaN(pct) ? "—" : (pct >= 0 ? "+" : "") + pct + "%"}</td>
      <td>${harvestMark(isH(y))}</td></tr>`;
  }).join("");
  return `<div class="card ${accent}">
      <div class="sec-hdr"><span class="hdr-icon">${icon}</span> ${chartTitle}
        <span style="margin-left:auto;"><button class="btn-dl" onclick="downloadCsv('${key}')">${t("btn_dl")}</button></span></div>
      <canvas id="c_${key}"></canvas></div>
    <div class="card ${accent}">
      <div class="sec-hdr"><span class="hdr-icon">📋</span> ${tableTitle}</div>
      <div style="overflow-x:auto;max-height:420px;overflow-y:auto;">
      <table class="res-table"><thead><tr><th>${t("th_year")}</th><th>${yLabel}</th><th>${t("th_change")}</th><th>${t("th_pct")}</th><th>${t("th_harvest")}</th></tr></thead>
      <tbody>${rows}</tbody></table></div></div>`;
}

// ── Economics ────────────────────────────────────────────────────────────────
// Defaults come from data/economics.json (via init_data); the user can edit
// every value. All calculations are in economics.js and re-run on each edit,
// without re-running the growth model.
let ECON_DEFAULTS = null;   // parsed economics.json, or null if unavailable
let ECON_LOAD_ERR = null;   // why it is unavailable
let ECON_GEC = null;        // ecozone behind the input card's volume column
let ECON_LAST = null;       // last computed economics, for the CSV
let ECON_CHARTS = [];       // live Chart instances on the Economics subtab
const CUR_SYMBOL = { USD: "US$", PEN: "S/" };
const byId = (id) => document.getElementById(id);
const curSym = () => CUR_SYMBOL[byId("econ_currency").value] || byId("econ_currency").value;
const labelOf = (id) => document.querySelector(`label[for="${id}"]`).textContent.trim();
// "US$/ha", but "S/ por ha" rather than "S//ha". A function declaration (hoisted)
// because the i18n table above calls it.
function perUnit(c, unit) {
  return c.endsWith("/") ? `${c} ${LANG === "es" ? "por" : "per"} ${unit}` : `${c}/${unit}`;
}

function buildEconTable() {
  byId("econ_tbody").innerHTML = DBH_CLASSES.map((cl, i) =>
    `<tr id="econ_row_${i+1}"><td class="dbh-lbl-cell">${cl} cm</td>
     <td class="econ-vol" id="econ_vol_${i+1}">—</td>
     <td><input type="number" id="price_${i+1}" min="0" step="0.01"></td></tr>`
  ).join("");
  byId("econ_min_dbh").innerHTML = Econ.CLASS_LOWER_CM
    .map(lo => `<option value="${lo}">≥ ${lo} cm</option>`).join("");
}

// Fill the inputs from a defaults object; with d = null, blank the numeric ones.
function setEconValues(d) {
  const set = (id, v) => { byId(id).value = (typeof v === "number" && isFinite(v)) ? v : ""; };
  set("econ_rate", d && d.interest_rate_pct);
  set("econ_reentry", d && d.reentry_cost_per_ha);
  set("econ_extraction", d && d.extraction_cost_per_m3);
  for (let i = 0; i < N_DBH; i++) set(`price_${i+1}`, d && d.price_per_m3 && d.price_per_m3[i]);
  if (!d) return;
  if (CUR_SYMBOL[d.currency]) byId("econ_currency").value = d.currency;
  // Snap the minimum cutting DBH to the first class whose lower bound reaches it.
  const m = Number(d.min_cutting_dbh_cm);
  const lo = isFinite(m) ? Econ.CLASS_LOWER_CM.find(x => x >= m) : Econ.CLASS_LOWER_CM[0];
  byId("econ_min_dbh").value = String(lo !== undefined ? lo : Econ.CLASS_LOWER_CM[N_DBH - 1]);
  byId("econ_terminal").checked = !!d.include_terminal_value;
}

function setEconMode(mode) {
  const accent = "linear-gradient(135deg,#8A5A3A,#5E3C25)";
  styleToggle(byId("econ_default"), mode === "default", accent);
  styleToggle(byId("econ_clear"), mode === "clear", accent);
}

const placeholderBanner = () => (ECON_DEFAULTS && ECON_DEFAULTS.placeholder)
  ? `<div class="econ-banner">${t("econ_placeholder")}</div>` : "";
const econLoadErr = () => T[LANG].econ_unavailable(translateErr(ECON_LOAD_ERR || "volume_m3_per_tree"));

// Labels with the currency, banner, volume column and "not sold" dimming.
// Safe to call before the table is built (applyLang runs first at startup).
function refreshEconInputs() {
  const tb = byId("econ_tbody");
  if (!tb || !tb.children.length) return;
  const c = curSym();
  byId("lbl_reentry").textContent = T[LANG].lbl_reentry(c);
  byId("lbl_extraction").textContent = T[LANG].lbl_extraction(c);
  byId("th_price").textContent = T[LANG].th_price(c);
  byId("econ_banner").innerHTML = ECON_DEFAULTS ? placeholderBanner()
    : APP_STATUS === "ready" ? `<div class="econ-banner err">${econLoadErr()}</div>` : "";

  const vols = Econ.volumesFor(ECON_DEFAULTS, ECON_GEC);
  const minDbh = Number(byId("econ_min_dbh").value);
  for (let i = 0; i < N_DBH; i++) {
    byId(`econ_vol_${i+1}`).textContent = vols ? fmt(vols[i], 3) : "—";
    byId(`econ_row_${i+1}`).classList.toggle("econ-unsold", Econ.CLASS_LOWER_CM[i] < minDbh);
  }
  const zone = !ECON_GEC ? t("econ_zone_unknown")
    : Econ.hasZoneVolumes(ECON_DEFAULTS, ECON_GEC) ? T[LANG].econ_zone(ECON_GEC)
    : T[LANG].econ_zone_default(ECON_GEC);
  byId("econ_vol_note").textContent = vols ? T[LANG].econ_vol_note(zone) : "";
}

// Read and validate the inputs. Blank or negative values are reported as
// missing; prices are only required for classes that are sold.
function readEcon(vols) {
  const num = (id) => { const v = parseFloat(byId(id).value); return isFinite(v) && v >= 0 ? v : null; };
  const missing = [];
  const req = (id, label) => { const v = num(id); if (v === null) missing.push(label); return v; };
  const rate_pct = req("econ_rate", labelOf("econ_rate"));
  const reentry = req("econ_reentry", labelOf("econ_reentry"));
  const extraction = req("econ_extraction", labelOf("econ_extraction"));
  const min_dbh_cm = Number(byId("econ_min_dbh").value);
  const prices = [], noPrice = [];
  for (let i = 0; i < N_DBH; i++) {
    const v = num(`price_${i+1}`);
    if (v === null && Econ.CLASS_LOWER_CM[i] >= min_dbh_cm) noPrice.push(DBH_CLASSES[i]);
    prices.push(v === null ? 0 : v);
  }
  if (noPrice.length) missing.push(T[LANG].econ_prices_of(noPrice.join(", ") + " cm"));
  return {
    missing,
    params: { currency: byId("econ_currency").value, rate_pct, reentry, extraction,
              min_dbh_cm, terminal: byId("econ_terminal").checked, prices, vols },
  };
}

function econMsg(icon, text) {
  return `<div class="out-empty"><div style="font-size:36px;">${icon}</div>
    <p style="font-size:13.5px;font-weight:600;color:#F6BE9A;max-width:600px;text-align:center;line-height:1.5;padding:0 16px;">${text}</p></div>`;
}

function barChart(canvasId, label, yLabel, xs, values) {
  const ctx = byId(canvasId);
  if (!ctx) return null;
  const axis = (text) => ({
    title: { display: true, text, font: { size: 11 }, color: CHART_TEXT },
    ticks: { font: { size: 10 }, color: CHART_TEXT },
    grid: { color: CHART_GRID }, border: { color: CHART_GRID },
  });
  return new Chart(ctx.getContext("2d"), {
    type: "bar",
    data: { labels: xs, datasets: [{ label, data: values, borderWidth: 0,
      backgroundColor: values.map(v => v < 0 ? "rgba(224,112,96,0.8)" : "rgba(0,169,157,0.8)") }] },
    options: {
      responsive: true, maintainAspectRatio: true,
      plugins: { legend: { labels: { color: CHART_TITLE_COLOR, font: { size: 11.5 }, boxWidth: 14 } } },
      scales: { x: axis(t("chart_year")), y: axis(yLabel) },
    },
  });
}

function renderVolume() {
  const el = byId("sub-vol"), s = SIM;
  const vols = Econ.volumesFor(ECON_DEFAULTS, s.gec);
  if (!vols) { el.innerHTML = econMsg("🪵", econLoadErr()); return; }
  const years = [...Array(s.sim_l + 1).keys()];
  const { standing } = Econ.volumeSeries(s, vols);
  el.innerHTML = placeholderBanner() + deltaTable(
    "vol", "🪵", t("sec_vol_chart"), t("sec_vol_table"),
    "card-accent-orange", years, standing, s.harvest_years, 2, T[LANG].th_vol(s.gec)) +
    `<div class="econ-note">${t("vol_note")}</div>`;
  lineChart("c_vol", t("vol_chart_label"), t("vol_y"), years, standing, s.harvest_years, "rgba(201,140,90,1)");
}

function renderEcon() {
  const el = byId("sub-econ"), s = SIM, L = T[LANG];
  ECON_CHARTS.forEach(ch => ch && ch.destroy());
  ECON_CHARTS = [];
  ECON_LAST = null;
  if (!s) return;
  const vols = Econ.volumesFor(ECON_DEFAULTS, s.gec);
  if (!vols) { el.innerHTML = econMsg("💰", econLoadErr()); return; }
  const { params: p, missing } = readEcon(vols);
  if (missing.length) { el.innerHTML = econMsg("💰", L.econ_missing(missing.join("; "))); return; }
  if (!s.harvest_years.length && !p.terminal) { el.innerHTML = econMsg("💰", t("econ_no_harvest")); return; }

  const e = Econ.compute(s, p);
  ECON_LAST = { e, p, gec: s.gec };
  const c = curSym();
  const loc = LANG === "es" ? "es-PE" : "en-US";
  const money = (v) => `${c} ${Math.round(v).toLocaleString(loc)}`;
  const cell = (v, bold) => `<td class="${v < 0 ? "neg" : ""}"${bold ? ' style="font-weight:700;"' : ""}>${money(v)}</td>`;
  const kpi = (lbl, val, main) =>
    `<div class="econ-kpi${main ? " main" : ""}"><div class="k-lbl">${lbl}</div><div class="k-val">${val}</div></div>`;

  let rows = e.rows.map(r => `<tr class="harvest-row"><td>${t("th_year")} ${r.year}</td>
      <td>${fmt(r.vol_cut, 2)}</td><td>${fmt(r.vol_sold, 2)}</td>
      ${cell(r.revenue)}${cell(r.costs)}${cell(r.net)}${cell(r.pv)}${cell(r.cum_npv, true)}</tr>`).join("");
  if (e.terminal) {
    const tm = e.terminal;
    rows += `<tr class="terminal-row"><td>${L.th_terminal_row(tm.year)}</td>
      <td>—</td><td>${fmt(tm.volume, 2)}</td><td colspan="3">${money(tm.value)}</td>
      ${cell(tm.pv)}${cell(e.totals.npv, true)}</tr>`;
  }

  el.innerHTML = placeholderBanner() +
    `<div class="econ-kpis">
       ${kpi(t("kpi_npv"), money(e.totals.npv), true)}
       ${kpi(t("kpi_revenue"), money(e.totals.revenue))}
       ${kpi(t("kpi_costs"), money(e.totals.costs))}
       ${kpi(t("kpi_vol_sold"), fmt(e.totals.vol_sold, 1))}
       ${kpi(t("kpi_sales"), `${e.totals.sales} / ${e.totals.harvests}`)}
       ${e.terminal ? kpi(t("kpi_terminal"), money(e.terminal.pv)) : ""}
     </div>
     <div class="card card-accent-orange">
       <div class="sec-hdr"><span class="hdr-icon">📈</span> ${L.sec_npv_chart(c)}
         <span style="margin-left:auto;"><button class="btn-dl" onclick="downloadCsv('econ')">${t("btn_dl")}</button></span></div>
       <canvas id="c_npv"></canvas></div>
     <div class="card card-accent-orange">
       <div class="sec-hdr"><span class="hdr-icon">💵</span> ${L.sec_net_chart(c)}</div>
       <canvas id="c_net"></canvas></div>
     <div class="card card-accent-orange">
       <div class="sec-hdr"><span class="hdr-icon">📋</span> ${t("sec_econ_table")}</div>
       <div style="overflow-x:auto;max-height:420px;overflow-y:auto;">
       <table class="res-table"><thead><tr><th>${t("th_year")}</th><th>${t("th_vol_cut")}</th><th>${t("th_vol_sold")}</th>
         <th>${L.th_revenue(c)}</th><th>${L.th_costs(c)}</th><th>${L.th_net(c)}</th><th>${L.th_pv(c)}</th><th>${L.th_cum_npv(c)}</th></tr></thead>
       <tbody>${rows}</tbody></table></div>
       <div class="econ-note">${L.econ_formula(p.rate_pct)}</div></div>`;

  const years = [...Array(s.sim_l + 1).keys()];
  ECON_CHARTS = [
    lineChart("c_npv", L.npv_label(c), L.npv_y(c), years, e.cumByYear, s.harvest_years,
              "rgba(246,190,154,1)", { stepped: true }),
    barChart("c_net", L.net_label(c), L.npv_y(c), e.rows.map(r => r.year), e.rows.map(r => r.net)),
  ];
}

// Any edit: refresh the card at once, re-compute the outputs shortly after.
let _econTimer = null;
function onEconChange() {
  refreshEconInputs();
  clearTimeout(_econTimer);
  _econTimer = setTimeout(() => { if (SIM) renderEcon(); }, 150);
}
byId("econ_card").addEventListener("input", onEconChange);
byId("econ_card").addEventListener("change", onEconChange);
byId("econ_default").addEventListener("click", () => {
  setEconValues(ECON_DEFAULTS); setEconMode("default"); onEconChange();
});
byId("econ_clear").addEventListener("click", () => {
  setEconValues(null); setEconMode("clear"); onEconChange();
});

// ── CSV downloads (native Save As via Rust, with a Blob fallback) ────────────
function stamp() {
  const d = new Date(), p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}
function toCsv(rows) { return rows.map(r => r.join(",")).join("\n"); }

async function saveCsv(name, csv) {
  try {
    const path = await invoke("save_text_file", { defaultName: name, contents: csv });
    if (path) console.log("Saved", path);
  } catch (e) {
    // Fallback: browser download.
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name; a.click();
  }
}

window.downloadCsv = function (which) {
  if (!SIM) return;
  const s = SIM, years = [...Array(s.sim_l + 1).keys()];
  const hy = s.harvest_years, hflag = (y) => hy.includes(y) ? 1 : 0;
  let rows, name;

  if (which === "tph") {
    name = `${t("csv_file_tph")}_${stamp()}.csv`;
    const head = [t("csv_year"), ...DBH_CLASSES.map(c => `TPH_${c}`), t("csv_total_tph"),
      ...DBH_CLASSES.map(c => `${t("csv_harv_prefix")}${c}`), t("csv_total_harvested"), t("csv_harvest_year")];
    rows = [head, ...years.map(y => [y,
      ...s.tph_mat[y].map(v => v.toFixed(4)), rowSum(s.tph_mat, y).toFixed(4),
      ...s.harv_mat[y].map(v => v.toFixed(4)), rowSum(s.harv_mat, y).toFixed(4), hflag(y)])];
  } else if (which === "ba") {
    name = `${t("csv_file_ba")}_${stamp()}.csv`;
    rows = [[t("csv_year"), t("csv_total_ba"), t("csv_harvest_year")],
      ...years.map(y => [y, rowSum(s.ba_mat, y).toFixed(4), hflag(y)])];
  } else if (which === "agb") {
    name = `${t("csv_file_agb")}_${stamp()}.csv`;
    rows = [[t("csv_year"), t("csv_total_agb"), "GEC", t("csv_harvest_year")],
      ...years.map(y => [y, rowSum(s.agb_mat, y).toFixed(4), s.gec, hflag(y)])];
  } else if (which === "div") {
    name = `${t("csv_file_div")}_${stamp()}.csv`;
    rows = [[t("csv_year"), t("csv_shannon"), t("csv_simpson"), t("csv_harvest_year")],
      ...years.map(y => [y, s.s1_vec[y].toFixed(6), s.s2_vec[y].toFixed(6), hflag(y)])];
  } else if (which === "vol") {
    const vols = Econ.volumesFor(ECON_DEFAULTS, s.gec);
    if (!vols) return;
    const { standing, cut } = Econ.volumeSeries(s, vols);
    name = `${t("csv_file_vol")}_${stamp()}.csv`;
    rows = [[t("csv_year"), t("csv_total_vol"), t("csv_vol_cut"), "GEC", t("csv_harvest_year")],
      ...years.map(y => [y, standing[y].toFixed(4), cut[y].toFixed(4), s.gec, hflag(y)])];
  } else if (which === "econ") {
    // Parameter block first, so every result file records the inputs behind it.
    if (!ECON_LAST) return;
    const { e, p, gec } = ECON_LAST;
    name = `${t("csv_file_econ")}_${stamp()}.csv`;
    rows = [[t("csv_param"), t("csv_value")],
      [t("csv_p_currency"), p.currency], [t("csv_p_rate"), p.rate_pct],
      [t("csv_p_reentry"), p.reentry], [t("csv_p_extraction"), p.extraction],
      [t("csv_p_min_dbh"), p.min_dbh_cm], [t("csv_p_terminal"), p.terminal ? 1 : 0],
      [t("csv_p_placeholder"), ECON_DEFAULTS && ECON_DEFAULTS.placeholder ? 1 : 0], ["GEC", gec],
      ...DBH_CLASSES.map((c, i) => [`${t("csv_p_price")}${c}`, p.prices[i]]),
      ...DBH_CLASSES.map((c, i) => [`${t("csv_p_vol")}${c}`, p.vols[i]]),
      [],
      [t("csv_year"), t("csv_vol_cut"), t("csv_vol_sold"), t("csv_revenue"), t("csv_costs"),
       t("csv_net"), t("csv_pv"), t("csv_cum_npv")],
      ...e.rows.map(r => [r.year, r.vol_cut.toFixed(4), r.vol_sold.toFixed(4), r.revenue.toFixed(2),
        r.costs.toFixed(2), r.net.toFixed(2), r.pv.toFixed(2), r.cum_npv.toFixed(2)]),
      []];
    if (e.terminal) rows.push(
      [`${t("csv_terminal")}_${e.terminal.year}`, e.terminal.value.toFixed(2)],
      [`${t("csv_terminal")}_${t("csv_pv")}`, e.terminal.pv.toFixed(2)]);
    rows.push([t("csv_npv"), e.totals.npv.toFixed(2)]);
  } else return;

  saveCsv(name, toCsv(rows));
};

// "Get Input Data": matched plot row + the entered initial (D) and target (TG) vectors.
document.getElementById("get_input_data").addEventListener("click", async () => {
  const lat = parseFloat(document.getElementById("lat").value);
  const lon = parseFloat(document.getElementById("lon").value);
  const iv = readVec("init"), tv = readVec("tgt");
  let head = [], vals = [];
  if (!isNaN(lat) && !isNaN(lon)) {
    try {
      const r = await invoke("find_nearest", { lat, lon });
      head = r.matched_headers.slice(); vals = r.matched_values.slice();
    } catch (_) { head = ["LAT", "LON"]; vals = [lat, lon]; }
  } else { head = ["LAT", "LON"]; vals = [lat, lon]; }
  for (let i = 1; i <= N_DBH; i++) head.push(`D${i}`);
  iv.forEach(v => vals.push(v));
  for (let i = 1; i <= N_DBH; i++) head.push(`TG${i}`);
  tv.forEach(v => vals.push(v));
  saveCsv(`matrixpro_input_${stamp()}.csv`, toCsv([head, vals]));
});

// ── Startup ──────────────────────────────────────────────────────────────────
async function start() {
  applyLang();
  buildStandTables();
  buildEconTable();
  setInitMode("manual");
  setTgtMode("manual");
  initMap();
  try {
    const info = await invoke("init_data");
    APP_STATUS = "ready"; APP_PLOTS = info.plots;
    const ec = info.economics;
    ECON_DEFAULTS = (ec && typeof ec === "object" && !Array.isArray(ec)) ? ec : null;
    ECON_LOAD_ERR = info.economics_error || (ec ? "economics.json is not a JSON object" : null);
    setEconValues(ECON_DEFAULTS);
    setEconMode(ECON_DEFAULTS ? "default" : "clear");
    refreshEconInputs();
    document.getElementById("status_text").textContent = T[LANG].ready(info.plots);
    console.log("Recruitment model vars:", info.vars_recruitment);
    console.log("Upgrowth model vars:", info.vars_upgrowth);
    console.log("Mortality model vars:", info.vars_mortality);
  } catch (err) {
    APP_STATUS = "error";
    document.getElementById("status_text").textContent = t("data_error");
    alert(T[LANG].err_load_data(translateErr(err)));
  }
}
window.addEventListener("DOMContentLoaded", start);
