import { useId, useState } from "react";
import { TrendingUp } from "lucide-react";
import { DEFAULT_SCENARIO, SCENARIO_PRESETS, SLIDER_FIELDS } from "../constants/simulator.js";
import { calculateRoutineSimulation } from "../utils/simulator.js";
import { ActiveDonut } from "../components/ActiveDonut.jsx";

export function WhatIfPage({
  pageHeadingRef,
  title,
  scenario,
  onChangeScenario,
  onResetScenario
}) {
  const formIds = useId();
  const [activeRoutineIndex, setActiveRoutineIndex] = useState(0);
  const [activeBalanceIndex, setActiveBalanceIndex] = useState(0);

  const simulation = calculateRoutineSimulation(scenario);
  const activeRoutine = simulation.routineDonut[activeRoutineIndex] || simulation.routineDonut[0];
  const activeBalance = simulation.balanceDonut[activeBalanceIndex] || simulation.balanceDonut[0];

  function matchesPreset(presetScenario) {
    return Object.keys(presetScenario).every(
      (key) => Number(scenario[key]) === Number(presetScenario[key])
    );
  }

  return (
    <section className="page-wrap page-wrap--wide" aria-labelledby="whatif-heading">
      <div className="overline">Explore a different routine</div>
      <h1 id="whatif-heading" className="page-title" ref={pageHeadingRef} tabIndex={-1}>
        {title}
      </h1>
      <p className="page-description">
        Adjust your routine and see how the numbers change over a week.
      </p>

      <div className="simulator-layout">
        <div className="panel simulator-controls">
          <div className="overline">Your proposed routine</div>
          <h3>Adjust your daily habits</h3>

          <div className="preset-group" role="group" aria-label="Routine presets">
            {SCENARIO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`filter-pill ${matchesPreset(preset.scenario) ? "is-active" : ""}`}
                aria-pressed={matchesPreset(preset.scenario)}
                title={preset.description}
                onClick={() => onResetScenario(preset.scenario)}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {SLIDER_FIELDS.map((item) => {
            const sliderId = `${formIds}-slider-${item.key}`;
            const valueText = `${scenario[item.key]} ${item.unit}`;

            return (
              <div className="slider-item" key={item.key}>
                <div className="slider-heading">
                  <label htmlFor={sliderId}>{item.label}</label>
                  <strong>
                    {scenario[item.key]} <small>{item.unit}</small>
                  </strong>
                </div>

                <input
                  id={sliderId}
                  type="range"
                  min={item.min}
                  max={item.max}
                  value={scenario[item.key]}
                  aria-valuemin={item.min}
                  aria-valuemax={item.max}
                  aria-valuenow={scenario[item.key]}
                  aria-valuetext={valueText}
                  onChange={(e) => onChangeScenario(item.key, Number(e.target.value))}
                />
              </div>
            );
          })}

          <button
            type="button"
            className="subtle-btn reset-sim"
            onClick={() => onResetScenario(DEFAULT_SCENARIO)}
          >
            Reset example routine
          </button>
        </div>

        <div className="simulator-charts">
          <article className="chart-card">
            <header className="chart-card-header">
              <div>
                <div className="overline">Weekly mix</div>
                <h3>Weekly time mix</h3>
                <p className="chart-hint">Hover a slice for the detail overlay.</p>
              </div>
              <div className="chart-card-trend">
                <TrendingUp size={16} aria-hidden="true" />
                {simulation.extraStudy >= 0 ? "+" : ""}
                {simulation.extraStudy.toFixed(1)} study hrs / week
              </div>
            </header>

            <ActiveDonut
              data={simulation.routineDonut}
              activeIndex={activeRoutineIndex}
              onActiveChange={setActiveRoutineIndex}
              centerLabel="hrs / week"
              centerValue={simulation.routineTotal.toFixed(0)}
              ariaLabel="Donut chart of weekly routine mix with active sector"
            />

            <ul className="chart-legend chart-legend--grid">
              {simulation.routineDonut.map((item, index) => (
                <li key={item.name}>
                  <button
                    type="button"
                    className={`chart-legend-btn ${index === activeRoutineIndex ? "is-active" : ""}`}
                    onClick={() => setActiveRoutineIndex(index)}
                    aria-pressed={index === activeRoutineIndex}
                  >
                    <i className="chart-swatch" style={{ background: item.fill }} aria-hidden="true" />
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>

            <footer className="chart-card-footer">
              <strong>{activeRoutine.name}</strong>
              <span>{activeRoutine.display}</span>
              <p>{activeRoutine.detail}</p>
            </footer>
          </article>

          <article className="chart-card">
            <header className="chart-card-header">
              <div>
                <div className="overline">Waking day</div>
                <h3>Focus, screen, open time</h3>
                <p className="chart-hint">How a typical day splits after sleep.</p>
              </div>
              <div className="chart-card-trend">
                <TrendingUp size={16} aria-hidden="true" />
                {simulation.screenSaved.toFixed(0)} screen hrs saved / week
              </div>
            </header>

            <ActiveDonut
              data={simulation.balanceDonut}
              activeIndex={activeBalanceIndex}
              onActiveChange={setActiveBalanceIndex}
              centerLabel="waking hrs"
              centerValue={simulation.wakingHours.toFixed(0)}
              ariaLabel="Donut chart of waking-day balance with active sector"
            />

            <ul className="chart-legend chart-legend--grid">
              {simulation.balanceDonut.map((item, index) => (
                <li key={item.name}>
                  <button
                    type="button"
                    className={`chart-legend-btn ${index === activeBalanceIndex ? "is-active" : ""}`}
                    onClick={() => setActiveBalanceIndex(index)}
                    aria-pressed={index === activeBalanceIndex}
                  >
                    <i className="chart-swatch" style={{ background: item.fill }} aria-hidden="true" />
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>

            <footer className="chart-card-footer">
              <strong>{activeBalance.label}</strong>
              <span>{activeBalance.display}</span>
              <p>{activeBalance.detail}</p>
            </footer>
          </article>

          <div className="simulation-message simulation-message--span">
            {simulation.message}
          </div>
        </div>
      </div>
    </section>
  );
}
