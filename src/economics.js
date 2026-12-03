// ============================================================================
// MatrixPro Peru — economics: stem volume, harvest revenue, costs and NPV.
//
// Pure functions of a SimResult (from the Rust `run_sim` command) and a
// parameter set; no DOM access. Runs in the frontend so that prices, costs and
// the interest rate can be changed without re-running the growth model.
//
// Per harvest year y (only DBH classes at or above the minimum cutting DBH are
// sold; trees cut below it count as volume cut but earn nothing):
//   revenue = Σ_sold  harvested trees/ha × volume/tree × price/m³
//   costs   = re-entry cost + extraction cost × volume sold   (0 if nothing sold)
//   net     = revenue − costs
//   PV      = net / (1 + r)^y,        NPV = Σ PV  (+ PV of standing value at end)
// ============================================================================
const Econ = (() => {
  // Lower bound (cm) of each of the 13 DBH classes: 10-15, 15-20, …, >=70.
  const CLASS_LOWER_CM = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70];

  /** Volume per tree (m³) for an ecozone, falling back to the `default` row. */
  function volumesFor(defaults, gec) {
    const t = defaults && defaults.volume_m3_per_tree;
    if (!t) return null;
    const v = (gec && t[gec]) || t.default;
    return Array.isArray(v) && v.length === CLASS_LOWER_CM.length ? v : null;
  }

  /** Whether `volumesFor` used the ecozone's own row (vs. the default). */
  function hasZoneVolumes(defaults, gec) {
    const t = defaults && defaults.volume_m3_per_tree;
    return !!(t && gec && Array.isArray(t[gec]));
  }

  // Σ row[i] × w[i], optionally only where mask[i] is true.
  function dot(row, w, mask) {
    let s = 0;
    for (let i = 0; i < row.length; i++) if (!mask || mask[i]) s += row[i] * w[i];
    return s;
  }

  /** Standing and harvested stem volume (m³/ha) for every simulated year. */
  function volumeSeries(sim, vols) {
    const standing = [], cut = [];
    for (let y = 0; y <= sim.sim_l; y++) {
      standing.push(dot(sim.tph_mat[y], vols));
      cut.push(dot(sim.harv_mat[y], vols));
    }
    return { standing, cut };
  }

  /**
   * p = { rate_pct, reentry, extraction, min_dbh_cm, terminal (bool),
   *       prices[13] (per m³), vols[13] (m³/tree) }
   */
  function compute(sim, p) {
    const sold = CLASS_LOWER_CM.map(lo => lo >= p.min_dbh_cm);
    const valueW = p.vols.map((v, i) => v * p.prices[i]);   // value per tree
    const disc = (y) => Math.pow(1 + p.rate_pct / 100, y);
    const { standing, cut } = volumeSeries(sim, p.vols);

    let cum = 0;
    const rows = sim.harvest_years.map((y) => {
      const volSold = dot(sim.harv_mat[y], p.vols, sold);
      const revenue = dot(sim.harv_mat[y], valueW, sold);
      const costs = volSold > 0 ? p.reentry + p.extraction * volSold : 0;
      const net = revenue - costs;
      const pv = net / disc(y);
      cum += pv;
      return { year: y, vol_cut: cut[y], vol_sold: volSold, revenue, costs, net, pv, cum_npv: cum };
    });

    // Optional liquidation value of the merchantable stand left at the end of
    // the horizon (never negative: a loss-making final cut would not be made).
    // If the last year was itself a harvest with sales, the stand is already
    // entered that year, so the re-entry cost is not charged a second time.
    let terminal = null;
    if (p.terminal) {
      const T = sim.sim_l;
      const vol = dot(sim.tph_mat[T], p.vols, sold);
      const enteredAtT = rows.some(r => r.year === T && r.vol_sold > 0);
      const gross = dot(sim.tph_mat[T], valueW, sold);
      const net = vol > 0 ? gross - p.extraction * vol - (enteredAtT ? 0 : p.reentry) : 0;
      const value = Math.max(0, net);
      terminal = { year: T, volume: vol, value, pv: value / disc(T) };
    }

    // Cumulative NPV (harvests only) carried forward to every year, for a step chart.
    const cumByYear = [];
    let c = 0, k = 0;
    for (let y = 0; y <= sim.sim_l; y++) {
      while (k < rows.length && rows[k].year === y) c = rows[k++].cum_npv;
      cumByYear.push(c);
    }

    const sum = (key) => rows.reduce((a, r) => a + r[key], 0);
    return {
      rows, terminal, cumByYear, standing, cut,
      totals: {
        revenue: sum("revenue"),
        costs: sum("costs"),
        vol_sold: sum("vol_sold"),
        sales: rows.filter(r => r.vol_sold > 0).length,
        harvests: rows.length,
        npv: cum + (terminal ? terminal.pv : 0),
      },
    };
  }

  return { CLASS_LOWER_CM, volumesFor, hasZoneVolumes, volumeSeries, compute };
})();

if (typeof module !== "undefined") module.exports = Econ;
