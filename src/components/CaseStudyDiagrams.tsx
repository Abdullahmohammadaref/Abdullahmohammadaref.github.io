import { useState } from 'react';
import type { DiagramId, EvalWidgetId } from '../types/caseStudy';

interface FlowModelMetric {
  model: string;
  macroF1: number;
  accuracy: number;
  weightedF1: number;
  selected?: boolean;
}

const FLOW_MODELS: FlowModelMetric[] = [
  { model: 'Logistic Regression', macroF1: 0.76, accuracy: 0.77, weightedF1: 0.77, selected: true },
  { model: 'Random Forest', macroF1: 0.73, accuracy: 0.74, weightedF1: 0.74 },
  { model: 'HistGradientBoostingClassifier', macroF1: 0.74, accuracy: 0.76, weightedF1: 0.75 },
];

const FEATURE_IMPORTANCES: Array<[string, number]> = [
  ['has_test_in_path', 0.597877],
  ['imports_http_framework', 0.509451],
  ['imports_db_orm', 0.500418],
  ['has_command_in_path', 0.451158],
  ['number_of_functions', 0.438558],
  ['number_of_classes', 0.406368],
  ['is_entry_point', 0.403807],
  ['external_import_ratio', 0.388988],
  ['has_view_in_path', 0.388366],
  ['number_of_decorators', 0.372796],
  ['number_of_standard_imports', 0.367248],
  ['import_count', 0.365089],
  ['has_script_in_path', 0.365041],
  ['imports_config_lib', 0.356454],
  ['has_model_in_path', 0.354854],
  ['imports_ml_lib', 0.346183],
  ['number_of_external_imports', 0.343744],
  ['functions_to_classes_ratio', 0.334926],
  ['has_main_in_name', 0.331881],
  ['has_config_in_path', 0.328693],
  ['imports_testing_library', 0.318738],
  ['path_depth', 0.313169],
  ['has_middleware_in_path', 0.299714],
  ['has_http_method_in_names', 0.289856],
  ['number_of_internal_imports', 0.278990],
  ['has_setup_teardown_in_names', 0.277597],
  ['inherits_model_class', 0.269400],
  ['has_url_in_path', 0.257175],
  ['has_url_in_name', 0.250186],
  ['inherits_exception_class', 0.238721],
  ['number_of_base_classes', 0.233873],
  ['has_test_prefix_in_names', 0.211667],
  ['has_route_in_path', 0.211649],
  ['has_util_in_path', 0.196653],
  ['number_of_imports', 0.194390],
  ['code_complexity', 0.191725],
  ['has_enum_in_path', 0.176117],
  ['has_wait_state', 0.174071],
  ['imports_cli_lib', 0.167591],
  ['has_conf_in_name', 0.160055],
  ['has_type_in_path', 0.159830],
  ['has_util_in_name', 0.151438],
  ['has_view_in_name', 0.148242],
  ['ratio_test_functions', 0.140978],
  ['has_core_in_path', 0.134225],
  ['imports_enum_lib', 0.131413],
  ['has_type_in_name', 0.129001],
  ['inherits_migration_class', 0.105152],
  ['has_migration_prefix_in_name', 0.105152],
  ['imports_migration_lib', 0.105152],
  ['inherits_enum_class', 0.104789],
  ['has_migration_in_path', 0.104683],
  ['has_controller_in_path', 0.094810],
  ['inherits_view_class', 0.090749],
  ['inherits_middleware_class', 0.079244],
  ['has_route_decorator', 0.070160],
  ['has_setting_in_name', 0.052165],
  ['has_cli_decorator', 0.049494],
  ['has_interceptor_in_path', 0.046250],
  ['has_ml_in_path', 0.034867],
  ['inherits_serializer_class', 0.025527],
  ['inherits_test_class', 0.018104],
  ['has_migrate_func_in_names', 0.003041],
  ['has_route_in_name', 0.000000],
  ['has_test_decorator', 0.000000],
  ['has_dataclass_decorator', 0.000000],
];

const FLOW_CONFUSION_CLASSES = [
  'command-line-interface_command',
  'config',
  'core',
  'entry_point',
  'enum',
  'middleware',
  'migration',
  'model',
  'other',
  'prediction_model',
  'router',
  'script',
  'test',
  'utility',
  'view',
];

const FLOW_CONFUSION_TABLE_LABELS = FLOW_CONFUSION_CLASSES.map((label) => {
  if (label === 'command-line-interface_command') return 'cli_cmd';
  if (label === 'prediction_model') return 'pred_mdl';
  return label;
});

const FLOW_CONFUSION_MATRIX = [
  [11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
  [0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2],
  [2, 2, 4, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
  [0, 1, 1, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0],
  [0, 0, 0, 0, 0, 5, 0, 0, 2, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 21, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 1, 0, 0, 0, 0, 9, 1, 0, 0, 1, 0, 1, 0],
  [0, 0, 0, 0, 0, 1, 0, 0, 6, 0, 0, 1, 0, 3, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0],
  [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 8, 0, 0, 1, 0],
  [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 10, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 20, 0, 0],
  [1, 3, 4, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 11, 0],
  [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 9],
];

interface CarsModelMetric {
  model: string;
  r2: number;
  cvScore: number;
  mae: string;
  rmse: string;
  selected?: boolean;
}

const CARS_MODELS: CarsModelMetric[] = [
  { model: 'LightGBM', r2: 0.8287, cvScore: 0.6602, mae: '98,922.89', rmse: '453,705.40', selected: true },
  { model: 'Linear Regression', r2: 0.8109, cvScore: 0.5684, mae: '110,718.84', rmse: '476,733.54' },
  { model: 'CatBoost', r2: 0.8045, cvScore: 0.6355, mae: '115,819.31', rmse: '484,787.27' },
  { model: 'XGBoost', r2: 0.7988, cvScore: 0.6553, mae: '107,831.25', rmse: '491,766.24' },
  { model: 'Random Forest', r2: 0.7566, cvScore: 0.6203, mae: '116,764.25', rmse: '540,865.18' },
];

const CARS_FEATURE_IMPORTANCES: Array<[string, number]> = [
  ['km', 835],
  ['km_per_year', 741],
  ['myear', 611],
  ['mileage_new', 232],
  ['Max Power Delivered', 212],
  ['power_to_weight_ratio', 178],
  ['Wheel Base', 176],
  ['Kerb Weight', 164],
  ['Displacement', 149],
  ['Max Torque Delivered', 141],
  ['Cargo Volume', 128],
  ['Top Speed', 126],
  ['Acceleration', 119],
  ['Rear Tread', 116],
  ['owner_type_first', 100],
  ['Color_white', 74],
  ['Alloy Wheel Size', 70],
  ['Max Power At', 69],
  ['owner_type_second', 56],
  ['Color_silver', 35],
  ['multi_hot__comfort_features_cruise control', 32],
  ['multi_hot__safety_features_passenger air bag', 31],
  ['multi_hot__exterior_features_wheel covers', 28],
  ['multi_hot__safety_features_crash sensor', 28],
  ['brand_name_chevrolet', 25],
  ['Color_red', 25],
  ['multi_hot__exterior_features_power antenna', 25],
  ['owner_type_third', 24],
  ['Color_grey', 24],
  ['fuel_petrol', 24],
];

export function CaseStudyDiagram({ id }: { id: DiagramId }) {
  switch (id) {
    case 'code-chat-pipeline':
      return <CodeChatPipelineSvg />;
    case 'flow-pipeline':
      return <FlowPipelineSvg />;
    case 'cars-pipeline':
      return <CarsPipelineSvg />;
    case 'drivebase-architecture':
      return <DriveBaseArchitectureSvg />;
    case 'drivebase-domain-map':
      return <DriveBaseDomainMapSvg />;
    case 'ecommerce-architecture':
      return <EcommerceArchitectureSvg />;
    case 'ecommerce-erd':
      return (
        <img
          src="/images/ecommerce-erd.svg"
          alt="Karizma Lighting & Electrical E-Commerce Chen ERD"
          className="w-full h-auto block"
        />
      );
    case 'fairshare-sync':
      return <FairShareSyncSvg />;
    case 'fairshare-erd':
      return <FairShareErdSvg />;
    case 'airline-uml':
      return <AirlineUmlSvg />;
    case 'airline-concurrency':
      return <AirlineConcurrencySvg />;
  }
}

export function CarResaleMetricsCharts() {
  return <CarsEvalWidget />;
}

export function CaseStudyEvalWidget({ id }: { id: EvalWidgetId }) {
  switch (id) {
    case 'flow-eval':
      return <FlowEvalWidget />;
    case 'cars-eval':
      return <CarsEvalWidget />;
  }
}

function CodeChatPipelineSvg() {
  return (
    <svg viewBox="0 0 360 474" className="w-full max-w-md h-auto mx-auto block" role="img" aria-label="Code Chat serverless request flow">
      <defs>
        <marker id="arrowCodeChat" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
        </marker>
      </defs>
      <text x="180" y="20" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">
        SERVERLESS REQUEST FLOW
      </text>
      {[
        { y: 34, title: 'Amazon S3', detail: 'Static HTML interface' },
        { y: 116, title: 'Browser', detail: 'Repository URL + task prompt' },
        { y: 198, title: 'AWS Lambda', detail: 'Request handler · scoped IAM role' },
        { y: 280, title: 'Amazon Bedrock', detail: 'Nova Lite inference' },
        { y: 362, title: 'Browser Response', detail: 'Rendered analysis result' },
      ].map((step, index, steps) => (
        <g key={step.title}>
          <rect x="30" y={step.y} width="300" height="56" fill={index === 2 ? '#F8F9FA' : '#FFFFFF'} stroke={index === 2 ? '#0F172A' : '#94A3B8'} strokeWidth={index === 2 ? 1.5 : 1} />
          <text x="180" y={step.y + 23} textAnchor="middle" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="700" fill="#0F172A">
            {step.title}
          </text>
          <text x="180" y={step.y + 41} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#475569">
            {step.detail}
          </text>
          {index < steps.length - 1 && (
            <>
              <line x1="180" y1={step.y + 57} x2="180" y2={steps[index + 1].y - 7} stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowCodeChat)" />
              {index === 2 && (
                <text x="190" y={step.y + 73} fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#64748B">
                  invoke
                </text>
              )}
            </>
          )}
        </g>
      ))}
      <rect x="30" y="438" width="300" height="26" fill="#F8F9FA" stroke="#CBD5E1" />
      <text x="180" y="455" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#475569">
        CloudWatch logs · budget alert monitors cost
      </text>
    </svg>
  );
}

function FlowPipelineSvg() {
  const lane1 = [
    { x: 28, w: 140, title: 'repositories.csv', sub1: 'dataset_files/', sub2: 'selected repos' },
    { x: 182, w: 140, title: 'dataset_builder.py', sub1: 'scrapes repos', sub2: 'bypasses flow.py' },
    { x: 336, w: 140, title: 'Shared Analysis', sub1: 'code_analyzer ->', sub2: 'builder -> analyzer', dashed: true },
    { x: 490, w: 140, title: 'dataset.csv', sub1: 'dataset_files/', sub2: 'extracted features' },
    { x: 644, w: 217, title: 'model_trainer.py', sub1: 'reads dataset.csv', sub2: 'trains classifier models' },
    { x: 875, w: 217, title: 'Model Artifacts (.pkl)', sub1: 'saved trained models', sub2: 'logistic_regression_classifier.pkl', accent: true },
  ];

  const lane2 = [
    { x: 28, w: 140, title: 'flow.py', sub1: '.zip -> bytes -> .py', sub2: 'parses files with ast' },
    { x: 182, w: 140, title: 'code_analyzer.py', sub1: 'CodeAnalyzer', sub2: '(ast.NodeVisitor)' },
    { x: 336, w: 140, title: 'graph_builder.py', sub1: 'build_graph()', sub2: 'NetworkX · labels' },
    { x: 490, w: 140, title: 'graph_analyzer.py', sub1: 'SCC · entry points', sub2: 'BFS + DFS order' },
    { x: 644, w: 140, title: 'file_role_predictor.py', sub1: 'loads .pkl model', sub2: '< 55% -> "Other"' },
    { x: 798, w: 140, title: 'Flask API', sub1: 'returns JSON', sub2: 'GET /graph' },
    { x: 952, w: 140, title: 'React + TS UI', sub1: 'React Flow + d3-force', sub2: '(or any frontend)', accent: true },
  ];

  const boxH = 62;

  return (
    <svg
      viewBox="0 0 1120 296"
      className="w-full h-auto block"
      role="img"
      aria-label="Flow two-lane offline training and runtime analysis pipeline"
    >
      <defs>
        <marker
          id="arrowSlate"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
        </marker>
      </defs>

      {/* Lane 01 */}
      <rect x="12" y="14" width="1096" height="110" fill="#FBFBFC" stroke="#CBD5E1" strokeWidth="1" />
      <text x="26" y="32" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">
        LANE 01: OFFLINE DATASET &amp; MODEL TRAINING
      </text>
      {lane1.map((step, idx) => (
        <g key={step.title}>
          <rect
            x={step.x}
            y={44}
            width={step.w}
            height={boxH}
            fill="#FFFFFF"
            stroke={step.accent ? '#0F172A' : '#94A3B8'}
            strokeWidth={step.accent ? 1.5 : 1}
            strokeDasharray={step.dashed ? '4 2' : undefined}
          />
          <text
            x={step.x + step.w / 2}
            y={65}
            textAnchor="middle"
            fontSize="10.2"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fill="#0F172A"
          >
            {step.title}
          </text>
          <text
            x={step.x + step.w / 2}
            y={82}
            textAnchor="middle"
            fontSize="8.2"
            fontFamily="JetBrains Mono, monospace"
            fill="#475569"
          >
            {step.sub1}
          </text>
          <text
            x={step.x + step.w / 2}
            y={95}
            textAnchor="middle"
            fontSize="8.2"
            fontFamily="JetBrains Mono, monospace"
            fill="#64748B"
          >
            {step.sub2}
          </text>
          {idx < lane1.length - 1 && (
            <line
              x1={step.x + step.w}
              y1={75}
              x2={lane1[idx + 1].x - 2}
              y2={75}
              stroke="#475569"
              strokeWidth="1.2"
              markerEnd="url(#arrowSlate)"
            />
          )}
        </g>
      ))}

      {/* Lane 02 */}
      <rect x="12" y="166" width="1096" height="116" fill="#FBFBFC" stroke="#CBD5E1" strokeWidth="1" />
      <text x="26" y="185" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">
        LANE 02: RUNTIME ANALYSIS &amp; GRAPH EXPLORER
      </text>

      {/* Dashed group marking the 3 stages reused by dataset_builder.py */}
      <rect
        x="176"
        y="193"
        width="460"
        height="76"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="1"
        strokeDasharray="4 3"
      />

      {lane2.map((step, idx) => (
        <g key={step.title}>
          <rect
            x={step.x}
            y={200}
            width={step.w}
            height={boxH}
            fill="#FFFFFF"
            stroke={step.accent ? '#0F172A' : '#94A3B8'}
            strokeWidth={step.accent ? 1.5 : 1}
          />
          <text
            x={step.x + step.w / 2}
            y={221}
            textAnchor="middle"
            fontSize={step.title.length > 18 ? '9.2' : '10.2'}
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fill="#0F172A"
          >
            {step.title}
          </text>
          <text
            x={step.x + step.w / 2}
            y={238}
            textAnchor="middle"
            fontSize="8.2"
            fontFamily="JetBrains Mono, monospace"
            fill="#475569"
          >
            {step.sub1}
          </text>
          <text
            x={step.x + step.w / 2}
            y={251}
            textAnchor="middle"
            fontSize="8.2"
            fontFamily="JetBrains Mono, monospace"
            fill="#64748B"
          >
            {step.sub2}
          </text>
          {idx < lane2.length - 1 && (
            <line
              x1={step.x + step.w}
              y1={231}
              x2={lane2[idx + 1].x - 2}
              y2={231}
              stroke="#475569"
              strokeWidth="1.2"
              markerEnd="url(#arrowSlate)"
            />
          )}
        </g>
      ))}

      {/* Connector: Shared Analysis in Lane 01 reuses the 3 boxed stages in Lane 02 */}
      <line
        x1="406"
        y1="106"
        x2="406"
        y2="191"
        stroke="#64748B"
        strokeWidth="1.1"
        strokeDasharray="4 3"
        markerEnd="url(#arrowSlate)"
      />
      <rect x="358" y="137" width="96" height="16" fill="#FFFFFF" />
      <text x="406" y="148" textAnchor="middle" fontSize="8.2" fontFamily="JetBrains Mono, monospace" fill="#64748B">
        reuses stages
      </text>

      {/* Connector: Trained .pkl artifact loaded by file_role_predictor.py */}
      <path
        d="M 984 106 L 984 145 L 714 145 L 714 198"
        fill="none"
        stroke="#0F172A"
        strokeWidth="1.2"
        strokeDasharray="4 3"
        markerEnd="url(#arrowSlate)"
      />
      <text x="849" y="140" textAnchor="middle" fontSize="8.3" fontFamily="JetBrains Mono, monospace" fill="#0F172A">
        loads .pkl artifact
      </text>
    </svg>
  );
}


function CarsPipelineSvg() {
  const row1 = [
    { x: 24, title: '1. Merge & Clean', sub: '37,813 rows · regex, [] -> Null' },
    { x: 256, title: '2. Train / Test Split', sub: '30,250 train · 7,563 test' },
    { x: 488, title: '3. EDA (Train Copy)', sub: 'histograms, heatmap, boxplots' },
    { x: 720, title: '4. Feature Engineering', sub: 'Age, km/yr, torque/weight' },
  ];
  const row2 = [
    { x: 24, title: '5. ColumnTransformer', sub: 'Yeo-Johnson + MultiHot (1,160)' },
    { x: 256, title: '6. 5-Fold Random CV', sub: '5 regressors tuned' },
    { x: 488, title: '7. log1p Target', sub: 'clipped expm1 eval' },
    { x: 720, title: '8. LightGBM Selected', sub: 'R² 0.8287 · MAE buffer' },
  ];
  const w = 210;
  const h = 58;

  return (
    <svg viewBox="0 0 954 196" className="w-full h-auto block" role="img" aria-label="Vehicle resale price prediction ML pipeline">
      <defs>
        <marker id="arrowCars" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
        </marker>
      </defs>

      {row1.map((s, i) => (
        <g key={s.title}>
          <rect x={s.x} y={18} width={w} height={h} fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
          <text x={s.x + w / 2} y={42} textAnchor="middle" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700" fill="#0F172A">{s.title}</text>
          <text x={s.x + w / 2} y={60} textAnchor="middle" fontSize="9.2" fontFamily="JetBrains Mono, monospace" fill="#475569">{s.sub}</text>
          {i < row1.length - 1 && (
            <line x1={s.x + w} y1={47} x2={row1[i + 1].x - 2} y2={47} stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowCars)" />
          )}
        </g>
      ))}

      <path d="M 825 76 L 825 97 L 129 97 L 129 116" fill="none" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#arrowCars)" />
      <text x="477" y="93" textAnchor="middle" fontSize="8.8" fontFamily="JetBrains Mono, monospace" fill="#64748B">
        test split untouched until transform and final evaluation
      </text>

      {row2.map((s, i) => (
        <g key={s.title}>
          <rect x={s.x} y={118} width={w} height={h} fill={i === 3 ? '#0F172A' : '#FFFFFF'} stroke={i === 3 ? '#0F172A' : '#94A3B8'} strokeWidth={i === 3 ? 1.5 : 1} />
          <text x={s.x + w / 2} y={142} textAnchor="middle" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700" fill={i === 3 ? '#FFFFFF' : '#0F172A'}>{s.title}</text>
          <text x={s.x + w / 2} y={160} textAnchor="middle" fontSize="9.2" fontFamily="JetBrains Mono, monospace" fill={i === 3 ? '#CBD5E1' : '#475569'}>{s.sub}</text>
          {i < row2.length - 1 && (
            <line x1={s.x + w} y1={147} x2={row2[i + 1].x - 2} y2={147} stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowCars)" />
          )}
        </g>
      ))}
    </svg>
  );
}

function UmlBox({ x, y, w, h, title, stereo, body }: { x: number; y: number; w: number; h: number; title: string; stereo?: string; body: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke="#64748B" strokeWidth="1" />
      <rect x={x} y={y} width={w} height={24} fill="#F8F9FA" stroke="#64748B" strokeWidth="1" />
      <text x={x + w / 2} y={y + 16} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#0F172A">
        {stereo ? `${stereo} ${title}` : title}
      </text>
      <text x={x + 8} y={y + 40} fontSize="8.8" fontFamily="JetBrains Mono, monospace" fill="#475569">{body}</text>
    </g>
  );
}

function AirlineUmlSvg() {
  return (
    <svg viewBox="0 0 1160 678" className="w-full h-auto block" role="img" aria-label="Airline Management System UML class diagram">
      <defs>
        <marker id="inheritTri" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
        </marker>
        <marker id="assocArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9" fill="none" stroke="#475569" strokeWidth="1.2" />
        </marker>
      </defs>

      {/* Legend */}
      <rect x="814" y="6" width="330" height="26" fill="#F8F9FA" stroke="#CBD5E1" strokeWidth="1" />
      <polygon points="828,19 838,14 838,24" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
      <text x="845" y="22" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#334155">Inheritance</text>
      <polygon points="926,19 933,14 940,19 933,24" fill="#0F172A" />
      <text x="946" y="22" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#334155">Composition</text>
      <line x1="1032" y1="19" x2="1056" y2="19" stroke="#475569" strokeWidth="1.2" markerEnd="url(#assocArr)" />
      <text x="1062" y="22" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#334155">Association</text>

      {/* Band 1: Geography & Fleet Catalog */}
      <text x="16" y="26" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">BAND 01: GEOGRAPHY &amp; CATALOG</text>
      <UmlBox x={16} y={40} w={136} h={52} title="Language" body="id, name" />
      <UmlBox x={196} y={40} w={180} h={52} title="Country" body="id, name, nationality" />
      <UmlBox x={426} y={40} w={146} h={52} title="City" body="id, name, country" />
      <UmlBox x={616} y={40} w={166} h={52} title="Airport" body="id, code, name, city" />
      <UmlBox x={832} y={40} w={148} h={52} title="Manufacturer" body="id, name, models" />
      <UmlBox x={1024} y={40} w={120} h={52} title="Model" body="id, name" />
      {/* Country -> Language (association) */}
      <line x1="196" y1="66" x2="153" y2="66" stroke="#475569" strokeWidth="1" markerEnd="url(#assocArr)" />
      {/* Country ◆-- City */}
      <polygon points="376,66 383,62 390,66 383,70" fill="#0F172A" />
      <line x1="390" y1="66" x2="426" y2="66" stroke="#0F172A" strokeWidth="1" />
      {/* Airport -> City (association) */}
      <line x1="616" y1="66" x2="573" y2="66" stroke="#475569" strokeWidth="1" markerEnd="url(#assocArr)" />
      {/* Manufacturer ◆-- Model */}
      <polygon points="980,66 987,62 994,66 987,70" fill="#0F172A" />
      <line x1="994" y1="66" x2="1024" y2="66" stroke="#0F172A" strokeWidth="1" />

      {/* Band 2: Aircraft Hierarchy */}
      <text x="16" y="126" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">BAND 02: AIRCRAFT HIERARCHY</text>
      <UmlBox x={16} y={156} w={220} h={54} stereo="<<abstract>>" title="Aircraft" body="id, model, currentAirport" />
      <UmlBox x={286} y={156} w={210} h={54} title="CommercialAircraft" body="capacity, baggage, cabins" />
      <UmlBox x={544} y={156} w={166} h={54} title="CargoAircraft" body="maxCargoWeightKg" />
      <UmlBox x={762} y={156} w={166} h={54} title="Cabin" body="id, name, wifi, seats" />
      <UmlBox x={978} y={156} w={166} h={54} title="Seat" body="id, row, column" />
      {/* CommercialAircraft --|> Aircraft */}
      <line x1="286" y1="183" x2="237" y2="183" stroke="#0F172A" strokeWidth="1.2" markerEnd="url(#inheritTri)" />
      {/* CargoAircraft --|> Aircraft (clear routing channel at y=140, below label) */}
      <path d="M 627 156 L 627 140 L 126 140 L 126 155" fill="none" stroke="#0F172A" strokeWidth="1.1" markerEnd="url(#inheritTri)" />
      {/* CommercialAircraft ◆-- Cabin */}
      <polygon points="496,194 503,190 510,194 503,198" fill="#0F172A" />
      <path d="M 510 194 L 520 194 L 520 226 L 845 226 L 845 210" fill="none" stroke="#0F172A" strokeWidth="1" />
      {/* Cabin ◆-- Seat */}
      <polygon points="928,183 935,179 942,183 935,187" fill="#0F172A" />
      <line x1="942" y1="183" x2="978" y2="183" stroke="#0F172A" strokeWidth="1" />

      {/* Band 3: Flight & Scheduling Hierarchy */}
      <text x="16" y="258" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">BAND 03: FLIGHT &amp; SCHEDULING HIERARCHY</text>
      <UmlBox x={16} y={319} w={228} h={54} stereo="<<abstract>>" title="Flight" body="id, number, dep/arr Airport" />
      <UmlBox x={300} y={278} w={208} h={54} title="CommercialFlight" body="flightInstances (List)" />
      <UmlBox x={300} y={360} w={208} h={54} title="CargoFlight" body="flightInstances (List)" />
      <UmlBox x={570} y={278} w={244} h={54} title="CommercialFlightInstance" body="commercialFlight, fares" />
      <UmlBox x={570} y={360} w={244} h={54} title="CargoFlightInstance" body="cargoFlight" />
      <UmlBox x={886} y={278} w={258} h={54} title="Fare" body="allowances, lounge, cabin" />
      <UmlBox x={886} y={360} w={258} h={54} stereo="<<abstract>>" title="FlightInstance" body="id, aircraft, dist, dep/arr" />
      {/* CommercialFlight & CargoFlight --|> Flight (fork bus) */}
      <path d="M 300 305 L 272 305 L 272 387 L 300 387" fill="none" stroke="#0F172A" strokeWidth="1.1" />
      <line x1="272" y1="346" x2="245" y2="346" stroke="#0F172A" strokeWidth="1.2" markerEnd="url(#inheritTri)" />
      {/* CommercialFlight ◆-- CommercialFlightInstance */}
      <polygon points="508,305 515,301 522,305 515,309" fill="#0F172A" />
      <line x1="522" y1="305" x2="570" y2="305" stroke="#0F172A" strokeWidth="1" />
      {/* CargoFlight ◆-- CargoFlightInstance */}
      <polygon points="508,387 515,383 522,387 515,391" fill="#0F172A" />
      <line x1="522" y1="387" x2="570" y2="387" stroke="#0F172A" strokeWidth="1" />
      {/* CommercialFlightInstance ◆-- Fare */}
      <polygon points="814,305 821,301 828,305 821,309" fill="#0F172A" />
      <line x1="828" y1="305" x2="886" y2="305" stroke="#0F172A" strokeWidth="1" />
      {/* CommercialFlightInstance --|> FlightInstance (center aisle y=346) */}
      <path d="M 692 332 L 692 346 L 1015 346 L 1015 359" fill="none" stroke="#0F172A" strokeWidth="1.1" markerEnd="url(#inheritTri)" />
      {/* CargoFlightInstance --|> FlightInstance */}
      <line x1="814" y1="387" x2="885" y2="387" stroke="#0F172A" strokeWidth="1.2" markerEnd="url(#inheritTri)" />

      {/* Band 4: People, Bookings & Enums */}
      <text x="16" y="446" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">BAND 04: PEOPLE, BOOKINGS &amp; ENUMS</text>
      <UmlBox x={16} y={499} w={216} h={54} stereo="<<abstract>>" title="Person" body="id, name, email, passport" />
      <UmlBox x={282} y={460} w={180} h={54} title="Passenger" body="List<Booking>" />
      <UmlBox x={282} y={538} w={180} h={54} stereo="<<abstract>>" title="Employee" body="salary" />
      <UmlBox x={516} y={460} w={274} h={54} title="Booking" body="id, ref, inst, fare, seat, price" />
      <UmlBox x={516} y={538} w={274} h={54} title="Pilot" body="licenceNumber, flightHours" />
      <UmlBox x={844} y={538} w={300} h={54} title="FlightAttendant" body="yearsOfExperience, firstAid" />

      {/* Cross-band references note */}
      <rect x="844" y="460" width="300" height="54" fill="#F8F9FA" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
      <text x="856" y="476" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">CROSS-BAND ASSOCIATIONS</text>
      <text x="856" y="491" fontSize="8.2" fontFamily="JetBrains Mono, monospace" fill="#334155">Aircraft→Model,Airport · Flight→Airport(×2)</text>
      <text x="856" y="505" fontSize="8.2" fontFamily="JetBrains Mono, monospace" fill="#334155">Instance→Aircraft · Fare→Cabin · Person→Country</text>

      {/* Passenger & Employee --|> Person (fork bus) */}
      <path d="M 282 487 L 257 487 L 257 565 L 282 565" fill="none" stroke="#0F172A" strokeWidth="1.1" />
      <line x1="257" y1="526" x2="233" y2="526" stroke="#0F172A" strokeWidth="1.2" markerEnd="url(#inheritTri)" />
      {/* Passenger ◆-- Booking */}
      <polygon points="462,487 469,483 476,487 469,491" fill="#0F172A" />
      <line x1="476" y1="487" x2="516" y2="487" stroke="#0F172A" strokeWidth="1" />
      {/* Pilot & FlightAttendant --|> Employee (center aisle y=526) */}
      <path d="M 516 565 L 489 565" fill="none" stroke="#0F172A" strokeWidth="1.1" />
      <path d="M 994 538 L 994 526 L 489 526 L 489 565" fill="none" stroke="#0F172A" strokeWidth="1.1" />
      <line x1="489" y1="565" x2="463" y2="565" stroke="#0F172A" strokeWidth="1.2" markerEnd="url(#inheritTri)" />

      {/* Enums strip */}
      <rect x="16" y="616" width="1128" height="46" fill="#F8F9FA" stroke="#CBD5E1" strokeWidth="1" />
      <text x="30" y="635" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">ENUMS</text>
      <text x="30" y="652" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#0F172A">
        AircraftType (COMMERCIAL, CARGO)  |  FlightType  |  FlightInstanceType  |  SubmitAction (ADD, UPDATE, NONE)
      </text>
    </svg>
  );
}

function AirlineConcurrencySvg() {
  return (
    <svg viewBox="0 0 970 250" className="w-full h-auto block" role="img" aria-label="Swing UI thread and 30-second autosave concurrency flow">
      <defs>
        <marker id="arrowConc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
        </marker>
      </defs>

      {/* Lane 1 */}
      <rect x="14" y="14" width="942" height="88" fill="#FBFBFC" stroke="#CBD5E1" strokeWidth="1" />
      <text x="28" y="34" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">
        LANE 01: MAIN / SWING UI THREAD
      </text>
      {[
        { x: 28, title: 'Startup main()', sub: '9 ordered load*() calls' },
        { x: 260, title: 'Memory Store', sub: 'ArrayList + HashMap idx' },
        { x: 492, title: 'CardLayout + Stack', sub: '15 panels + back history' },
        { x: 724, title: 'CRUD Action', sub: 'sync(lock) -> populate()' },
      ].map((s, i) => (
        <g key={s.title}>
          <rect x={s.x} y={44} width={205} height={46} fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
          <text x={s.x + 102} y={64} textAnchor="middle" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="700" fill="#0F172A">{s.title}</text>
          <text x={s.x + 102} y={80} textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#475569">{s.sub}</text>
          {i < 3 && <line x1={s.x + 205} y1={67} x2={s.x + 230} y2={67} stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowConc)" />}
        </g>
      ))}

      {/* Center Lock */}
      <rect x="385" y="109" width="200" height="32" fill="#0F172A" />
      <text x="485" y="129" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#FFFFFF">
        SHARED MUTEX: Object lock
      </text>
      <line x1="826" y1="90" x2="826" y2="125" stroke="#0F172A" strokeWidth="1.1" strokeDasharray="3 3" />
      <line x1="826" y1="125" x2="587" y2="125" stroke="#0F172A" strokeWidth="1.1" markerEnd="url(#arrowConc)" />

      {/* Lane 2 */}
      <rect x="14" y="148" width="942" height="88" fill="#FBFBFC" stroke="#CBD5E1" strokeWidth="1" />
      <text x="28" y="168" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">
        LANE 02: AUTOSAVE BACKGROUND THREAD
      </text>
      {[
        { x: 28, title: 'Thread.sleep(30000)', sub: '30-second interval loop' },
        { x: 260, title: 'Acquire lock', sub: 'synchronized (lock)' },
        { x: 492, title: 'saveData()', sub: 'full-file FileWriter' },
        { x: 724, title: '16 Root .txt Files', sub: ';-delimited child IDs' },
      ].map((s, i) => (
        <g key={s.title}>
          <rect x={s.x} y={178} width={205} height={46} fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
          <text x={s.x + 102} y={198} textAnchor="middle" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="700" fill="#0F172A">{s.title}</text>
          <text x={s.x + 102} y={214} textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#475569">{s.sub}</text>
          {i < 3 && <line x1={s.x + 205} y1={201} x2={s.x + 230} y2={201} stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowConc)" />}
        </g>
      ))}
      <line x1="362" y1="178" x2="362" y2="125" stroke="#0F172A" strokeWidth="1.1" strokeDasharray="3 3" />
      <line x1="362" y1="125" x2="383" y2="125" stroke="#0F172A" strokeWidth="1.1" markerEnd="url(#arrowConc)" />
    </svg>
  );
}

function DriveBaseArchitectureSvg() {
  const edgeChips = [
    { x: 80, w: 156, label: 'HTTPS · HSTS' },
    { x: 244, w: 156, label: 'Rate limiting' },
    { x: 408, w: 184, label: 'IP-allowlisted /admin' },
    { x: 600, w: 140, label: 'Static / SPA' },
  ];

  const apiChips = [
    { x: 80, w: 164, label: '12 routers · /api/' },
    { x: 252, w: 156, label: 'CSRF · Sessions' },
    { x: 416, w: 172, label: 'RBAC · business_id' },
    { x: 596, w: 144, label: 'Fernet secrets' },
  ];

  const coreModules = [
    { x: 80, w: 162, title: 'Finance & Tax', sub: 'Decimal · VAT · cash book' },
    { x: 250, w: 156, title: 'Bank Import', sub: 'CAMT · MT940 · CSV' },
    { x: 414, w: 176, title: 'Docs & E-Invoices', sub: 'ReportLab · .docx · ZUGFeRD' },
    { x: 598, w: 142, title: 'mobile.de', sub: 'sim / sandbox / live' },
  ];

  const storageCards = [
    { x: 80, w: 224, title: 'SQLite (WAL)', sub: 'IMMEDIATE · 20s timeout', dark: true },
    { x: 318, w: 204, title: 'Media & Static', sub: 'media/ · dist/', dark: false },
    { x: 536, w: 204, title: 'PDF Generators', sub: 'private repo', dark: false },
  ];

  const cicdCards = [
    { x: 52, w: 320, title: 'Deploy (master) · deploy.yml', sub: 'tests → backup → build → migrate' },
    { x: 388, w: 328, title: 'Backups (cron) · backup.sh', sub: '03:00 daily · 30d + monthly · rclone' },
    { x: 732, w: 294, title: 'Release (v* tag)', sub: 'Tauri build · auto-update' },
  ];

  return (
    <svg
      viewBox="0 0 1080 672"
      className="w-full h-auto block"
      role="img"
      aria-label="DriveBase minimal system architecture diagram"
    >
      <defs>
        <pattern id="dbArchGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="1" />
        </pattern>
        <marker id="dbArrowRuntime" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="#0F172A" />
        </marker>
        <marker id="dbArrowOps" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="#64748B" />
        </marker>
      </defs>

      {/* Background & 24px blueprint grid */}
      <rect x="0" y="0" width="1080" height="672" fill="#FFFFFF" />
      <rect x="0" y="52" width="1080" height="620" fill="url(#dbArchGrid)" />

      {/* Header (52px tall) */}
      <rect x="0" y="0" width="1080" height="52" fill="#FBFBFC" />
      <line x1="0" y1="52" x2="1080" y2="52" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="52" y="21" width="10" height="10" fill="#0F172A" />
      <text x="72" y="31" fontSize="14" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fill="#0F172A">
        DriveBase — System Architecture
      </text>

      {/* Inline Legend (right-aligned in header) */}
      <line x1="722" y1="26" x2="758" y2="26" stroke="#0F172A" strokeWidth="1.5" />
      <text x="766" y="30" fontSize="10" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        Runtime
      </text>
      <text x="822" y="30" fontSize="10" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#CBD5E1">
        ·
      </text>
      <line x1="836" y1="26" x2="872" y2="26" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
      <text x="880" y="30" fontSize="10" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        Deploy / Backup / Updates
      </text>

      {/* Layer 1: Dashed Boundaries (drawn before cards and arrows) */}
      {/* OCI VM · DOCKER COMPOSE boundary wrapping 02–05 */}
      <rect
        x="52"
        y="184"
        width="716"
        height="352"
        fill="#FBFBFC"
        stroke="#64748B"
        strokeWidth="1.25"
        strokeDasharray="6 4"
      />
      <rect x="64" y="175" width="194" height="16" fill="#FFFFFF" />
      <text x="70" y="187" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fontWeight="700" fill="#475569">
        OCI VM · DOCKER COMPOSE
      </text>

      {/* EXTERNAL boundary (right column alongside 03–05) */}
      <rect
        x="820"
        y="296"
        width="206"
        height="240"
        fill="#FBFBFC"
        stroke="#64748B"
        strokeWidth="1.25"
        strokeDasharray="6 4"
      />
      <rect x="832" y="287" width="76" height="16" fill="#FFFFFF" />
      <text x="838" y="299" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fontWeight="700" fill="#475569">
        EXTERNAL
      </text>

      {/* 01 / CLIENTS (outside Docker boundary) */}
      <text x="52" y="80" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fontWeight="700" fill="#64748B">
        01 / CLIENTS
      </text>
      <rect x="52" y="88" width="348" height="52" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.25" />
      <text x="226" y="110" textAnchor="middle" fontSize="12" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fill="#0F172A">
        React 19 + TypeScript SPA
      </text>
      <text x="226" y="127" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        i18next (de / en) · TanStack Query
      </text>

      <rect x="420" y="88" width="348" height="52" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.25" />
      <text x="594" y="110" textAnchor="middle" fontSize="12" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fill="#0F172A">
        Desktop App (Tauri v2)
      </text>
      <text x="594" y="127" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        Folder sync (3s poll) · auto-updater
      </text>

      {/* 02 / EDGE */}
      <rect x="68" y="210" width="684" height="62" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
      <text x="80" y="227" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fontWeight="700" fill="#64748B">
        02 / EDGE
      </text>
      <text x="740" y="227" textAnchor="end" fontSize="9" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        nginx:alpine
      </text>
      {edgeChips.map((chip) => (
        <g key={chip.label}>
          <rect x={chip.x} y={236} width={chip.w} height={26} fill="#F8F9FA" stroke="#CBD5E1" strokeWidth="1" />
          <text
            x={chip.x + chip.w / 2}
            y={253}
            textAnchor="middle"
            fontSize="9.5"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
            fill="#1E293B"
          >
            {chip.label}
          </text>
        </g>
      ))}

      {/* 03 / API & SECURITY */}
      <rect x="68" y="298" width="684" height="64" fill="#F8F9FA" stroke="#0F172A" strokeWidth="1.5" />
      <text x="80" y="316" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fontWeight="700" fill="#0F172A">
        03 / API &amp; SECURITY
      </text>
      <text x="740" y="316" textAnchor="end" fontSize="9" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        Django 5.2 + Django Ninja · Gunicorn
      </text>
      {apiChips.map((chip) => (
        <g key={chip.label}>
          <rect x={chip.x} y={325} width={chip.w} height={27} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <text
            x={chip.x + chip.w / 2}
            y={342}
            textAnchor="middle"
            fontSize="9.5"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
            fill="#1E293B"
          >
            {chip.label}
          </text>
        </g>
      ))}

      {/* 04 / CORE MODULES */}
      <rect x="68" y="382" width="684" height="64" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
      <text x="80" y="399" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fontWeight="700" fill="#64748B">
        04 / CORE MODULES
      </text>
      {coreModules.map((mod) => (
        <g key={mod.title}>
          <rect x={mod.x} y={406} width={mod.w} height={32} fill="#F8F9FA" stroke="#CBD5E1" strokeWidth="1" />
          <text
            x={mod.x + mod.w / 2}
            y={420}
            textAnchor="middle"
            fontSize="10.5"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="700"
            fill="#0F172A"
          >
            {mod.title}
          </text>
          <text
            x={mod.x + mod.w / 2}
            y={432}
            textAnchor="middle"
            fontSize="7.8"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
            fill="#475569"
          >
            {mod.sub}
          </text>
        </g>
      ))}

      {/* 05 / STORAGE */}
      <rect x="68" y="466" width="684" height="58" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
      <text x="80" y="482" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fontWeight="700" fill="#64748B">
        05 / STORAGE
      </text>
      {storageCards.map((st) => (
        <g key={st.title}>
          <rect
            x={st.x}
            y={488}
            width={st.w}
            height={28}
            fill="#F8F9FA"
            stroke={st.dark ? '#0F172A' : '#94A3B8'}
            strokeWidth={st.dark ? 1.5 : 1}
          />
          <text
            x={st.x + st.w / 2}
            y={500}
            textAnchor="middle"
            fontSize="10"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="700"
            fill="#0F172A"
          >
            {st.title}
          </text>
          <text
            x={st.x + st.w / 2}
            y={511}
            textAnchor="middle"
            fontSize="8"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
            fill="#475569"
          >
            {st.sub}
          </text>
        </g>
      ))}

      {/* EXTERNAL cards (right column) */}
      <rect x="836" y="310" width="174" height="44" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
      <text x="923" y="329" textAnchor="middle" fontSize="11" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fill="#0F172A">
        SMTP
      </text>
      <text x="923" y="344" textAnchor="middle" fontSize="8.8" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        2FA &amp; approvals
      </text>

      <rect x="836" y="400" width="174" height="44" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
      <text x="923" y="419" textAnchor="middle" fontSize="11" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fill="#0F172A">
        mobile.de API
      </text>
      <text x="923" y="434" textAnchor="middle" fontSize="8.8" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        REST API
      </text>

      <rect x="836" y="476" width="174" height="44" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
      <text x="923" y="495" textAnchor="middle" fontSize="11" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fill="#0F172A">
        GitHub Releases
      </text>
      <text x="923" y="510" textAnchor="middle" fontSize="8.8" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        Windows installer
      </text>

      {/* 06 / CI/CD & BACKUPS (bottom row, outside Docker boundary) */}
      <text x="52" y="582" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fontWeight="700" fill="#64748B">
        06 / CI/CD &amp; BACKUPS
      </text>
      {cicdCards.map((c) => (
        <g key={c.title}>
          <rect x={c.x} y={592} width={c.w} height={54} fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
          <text
            x={c.x + c.w / 2}
            y={614}
            textAnchor="middle"
            fontSize="11"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="700"
            fill="#0F172A"
          >
            {c.title}
          </text>
          <text
            x={c.x + c.w / 2}
            y={632}
            textAnchor="middle"
            fontSize="9"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
            fill="#475569"
          >
            {c.sub}
          </text>
        </g>
      ))}

      {/* Arrows & Labels (drawn last so arrowheads are never clipped) */}
      {/* React 19 SPA -> 02 / EDGE */}
      <line x1="226" y1="140" x2="226" y2="208" stroke="#0F172A" strokeWidth="1.25" markerEnd="url(#dbArrowRuntime)" />
      <rect x="232" y="156" width="42" height="14" fill="#FFFFFF" />
      <text x="236" y="166" fontSize="8.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        HTTPS
      </text>

      {/* Desktop App -> 02 / EDGE */}
      <line x1="594" y1="140" x2="594" y2="208" stroke="#0F172A" strokeWidth="1.25" markerEnd="url(#dbArrowRuntime)" />
      <rect x="600" y="156" width="80" height="14" fill="#FFFFFF" />
      <text x="604" y="166" fontSize="8.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        HTTPS · sync
      </text>

      {/* 02 / EDGE -> 03 / API & SECURITY */}
      <line x1="410" y1="272" x2="410" y2="296" stroke="#0F172A" strokeWidth="1.25" markerEnd="url(#dbArrowRuntime)" />
      <rect x="416" y="277" width="68" height="14" fill="#FBFBFC" />
      <text x="420" y="287" fontSize="8.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        proxy :8000
      </text>

      {/* 03 / API & SECURITY -> 04 / CORE MODULES */}
      <line x1="410" y1="362" x2="410" y2="380" stroke="#0F172A" strokeWidth="1.25" markerEnd="url(#dbArrowRuntime)" />

      {/* 04 / CORE MODULES -> 05 / STORAGE (3 vertical solid arrows) */}
      <line x1="192" y1="446" x2="192" y2="464" stroke="#0F172A" strokeWidth="1.25" markerEnd="url(#dbArrowRuntime)" />
      <line x1="420" y1="446" x2="420" y2="464" stroke="#0F172A" strokeWidth="1.25" markerEnd="url(#dbArrowRuntime)" />
      <line x1="638" y1="446" x2="638" y2="464" stroke="#0F172A" strokeWidth="1.25" markerEnd="url(#dbArrowRuntime)" />

      {/* 03 / API & SECURITY -> SMTP */}
      <line x1="752" y1="332" x2="834" y2="332" stroke="#0F172A" strokeWidth="1.25" markerEnd="url(#dbArrowRuntime)" />
      <rect x="779" y="317" width="28" height="12" fill="#FFFFFF" />
      <text x="793" y="326" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        TLS
      </text>

      {/* mobile.de card -> mobile.de API */}
      <line x1="740" y1="422" x2="834" y2="422" stroke="#0F172A" strokeWidth="1.25" markerEnd="url(#dbArrowRuntime)" />
      <rect x="777" y="407" width="32" height="12" fill="#FFFFFF" />
      <text x="793" y="416" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
        REST
      </text>

      {/* Deploy (master) -> left rail into OCI VM · DOCKER COMPOSE boundary */}
      <path
        d="M 52 619 H 24 V 360 H 50"
        fill="none"
        stroke="#64748B"
        strokeWidth="1.25"
        strokeDasharray="5 4"
        markerEnd="url(#dbArrowOps)"
      />
      <text
        x="16"
        y="486"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontWeight="700"
        fill="#64748B"
        transform="rotate(-90 16 486)"
      >
        SSH DEPLOY
      </text>

      {/* Backups (cron) -> split bus up into SQLite (WAL) + Media & Static */}
      <path
        d="M 552 592 V 556 H 192 V 518"
        fill="none"
        stroke="#64748B"
        strokeWidth="1.25"
        strokeDasharray="5 4"
        markerEnd="url(#dbArrowOps)"
      />
      <path
        d="M 420 556 V 518"
        fill="none"
        stroke="#64748B"
        strokeWidth="1.25"
        strokeDasharray="5 4"
        markerEnd="url(#dbArrowOps)"
      />
      <rect x="278" y="548" width="66" height="14" fill="#FFFFFF" />
      <text x="311" y="558" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#64748B">
        DB + media
      </text>

      {/* Release (v* tag) -> GitHub Releases */}
      <path
        d="M 923 592 V 522"
        fill="none"
        stroke="#64748B"
        strokeWidth="1.25"
        strokeDasharray="5 4"
        markerEnd="url(#dbArrowOps)"
      />
      <rect x="929" y="552" width="54" height="14" fill="#FFFFFF" />
      <text x="933" y="562" fontSize="8.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#64748B">
        publishes
      </text>

      {/* GitHub Releases -> right outer rail up to Desktop App */}
      <path
        d="M 1010 498 H 1054 V 114 H 770"
        fill="none"
        stroke="#64748B"
        strokeWidth="1.25"
        strokeDasharray="5 4"
        markerEnd="url(#dbArrowOps)"
      />
      <text
        x="1064"
        y="306"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontWeight="700"
        fill="#64748B"
        transform="rotate(90 1064 306)"
      >
        AUTO-UPDATES
      </text>
    </svg>
  );
}

function ChenEntity({
  x,
  y,
  w,
  h = 28,
  label,
  primary = false,
  borderColor = '#475569',
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  primary?: boolean;
  borderColor?: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={primary ? '#0F172A' : '#FFFFFF'}
        stroke={primary ? '#0F172A' : borderColor}
        strokeWidth={primary ? 1.5 : 1.25}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + 3.5}
        textAnchor="middle"
        fontSize={primary ? '10' : '8.5'}
        fontFamily="JetBrains Mono, monospace"
        fontWeight="700"
        fill={primary ? '#FFFFFF' : '#0F172A'}
      >
        {label}
      </text>
    </g>
  );
}

function ChenRel({
  cx,
  cy,
  rx,
  ry = 14,
  label,
}: {
  cx: number;
  cy: number;
  rx?: number;
  ry?: number;
  label: string;
}) {
  const autoRx = rx ?? Math.max(30, label.length * 3.15 + 14);
  const pts = `${cx},${cy - ry} ${cx + autoRx},${cy} ${cx},${cy + ry} ${cx - autoRx},${cy}`;
  return (
    <g>
      <polygon points={pts} fill="#FFFFFF" stroke="#64748B" strokeWidth="1" />
      <text
        x={cx}
        y={cy + 2.8}
        textAnchor="middle"
        fontSize="7.4"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="500"
        fill="#334155"
      >
        {label}
      </text>
    </g>
  );
}

function CardLabel({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontSize="7"
      fontFamily="JetBrains Mono, monospace"
      fontWeight="700"
      fill="#334155"
      stroke="#FFFFFF"
      strokeWidth="3"
      paintOrder="stroke"
    >
      {text}
    </text>
  );
}

function DriveBaseDomainMapSvg() {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const zoomIn = () => setScale((s) => Math.min(3, Math.round((s + 0.25) * 100) / 100));
  const zoomOut = () =>
    setScale((s) => {
      const next = Math.max(1, Math.round((s - 0.25) * 100) / 100);
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  const resetZoom = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    setDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging || scale <= 1) return;
    setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };
  const handleMouseUp = () => setDragging(false);

  const vx = 355;
  const vy = 266;

  return (
    <div className="relative w-full border border-slate-200 bg-white overflow-hidden select-none">
      {/* Zoom controls (top-left) */}
      <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 bg-white/95 border border-slate-300 shadow-2xs p-0.5 font-mono text-xs">
        <button
          type="button"
          onClick={zoomOut}
          disabled={scale <= 1}
          title="Zoom out"
          className="w-6 h-6 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          −
        </button>
        <span className="px-1.5 text-[10px] text-slate-600 tabular-nums min-w-[38px] text-center">
          {Math.round(scale * 100)}%
        </span>
        <button
          type="button"
          onClick={zoomIn}
          disabled={scale >= 3}
          title="Zoom in"
          className="w-6 h-6 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          +
        </button>
        {scale > 1 && (
          <button
            type="button"
            onClick={resetZoom}
            title="Reset zoom"
            className="px-1.5 h-6 text-[10px] text-slate-600 hover:bg-slate-100 border-l border-slate-200 cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      {/* Pan/Zoom surface */}
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className={scale > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'}
      >
        <svg
          viewBox="-16 -12 1396 908"
          className="w-full h-auto block bg-white transition-transform duration-100 ease-out"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            transformOrigin: 'center center',
          }}
          role="img"
          aria-label="DriveBase Chen Entity Relationship Diagram"
        >
          <rect x="-16" y="-12" width="1396" height="908" fill="#FFFFFF" />

          {/* 4 Non-Overlapping Bounded-Context Zones */}
          {/* Zone 01: Tenancy, Users & Business Ops (14 tables) - Slate */}
          <path
            d="M 156 10 L 548 10 L 548 86 L 1170 86 L 1170 338 L 1356 338 L 1356 486 L 1036 486 L 1036 254 L 548 254 L 548 106 L 156 106 Z"
            fill="#F1F5F9"
            fillOpacity="0.55"
            stroke="#94A3B8"
            strokeWidth="1.25"
            strokeDasharray="5 3"
          />

          {/* Zone 02: Vehicle Inventory & Specifications (10 tables) - Steel Blue */}
          <path
            d="M 6 88 L 140 88 L 140 236 L 414 236 L 414 300 L 140 300 L 140 524 L 6 524 Z"
            fill="#F0F5FA"
            fillOpacity="0.55"
            stroke="#93B4CE"
            strokeWidth="1.25"
            strokeDasharray="5 3"
          />

          {/* Zone 03: Banking, Transactions & Cash Flow (11 tables) - Muted Teal (two boxes + parallel tunnel) */}
          <rect
            x="564"
            y="266"
            width="376"
            height="218"
            fill="#F0F9F8"
            fillOpacity="0.55"
            stroke="#80BCB7"
            strokeWidth="1.25"
            strokeDasharray="5 3"
          />
          <rect
            x="108"
            y="564"
            width="378"
            height="218"
            fill="#F0F9F8"
            fillOpacity="0.55"
            stroke="#80BCB7"
            strokeWidth="1.25"
            strokeDasharray="5 3"
          />
          <polygon
            points="564,462 564,484 486,586 486,564"
            fill="#F0F9F8"
            fillOpacity="0.55"
          />
          <line x1="564" y1="462" x2="486" y2="564" stroke="#80BCB7" strokeWidth="1.25" strokeDasharray="5 3" />
          <line x1="564" y1="484" x2="486" y2="586" stroke="#80BCB7" strokeWidth="1.25" strokeDasharray="5 3" />

          {/* Zone 04: Documents & E-Invoicing (6 tables) - Muted Indigo */}
          <rect
            x="498"
            y="652"
            width="486"
            height="214"
            fill="#F5F3FF"
            fillOpacity="0.50"
            stroke="#A5B4FC"
            strokeWidth="1.25"
            strokeDasharray="5 3"
          />

          {/* Business-scoped sub-note inside Zone 01 */}
          <text x="350" y="99" textAnchor="middle" fontSize="7.4" fontFamily="JetBrains Mono, monospace" fill="#64748B">
            Business-scoped (relationship lines omitted for readability)
          </text>

          {/* Lines (rendered behind shapes) */}
          <g stroke="#94A3B8" strokeWidth="1" fill="none">
            {/* Left column -> diamonds -> Vehicle */}
            <line x1="126" y1="112" x2="196" y2="112" />
            <line x1="196" y1="112" x2={vx} y2={vy} />
            <line x1="70" y1="126" x2="70" y2="176" />

            <line x1="126" y1="190" x2="196" y2="190" />
            <line x1="196" y1="190" x2={vx} y2={vy} />

            <line x1="126" y1="234" x2="196" y2="234" />
            <line x1="196" y1="234" x2={vx} y2={vy} />

            <line x1="126" y1="278" x2="196" y2="278" />
            <line x1="196" y1="278" x2={vx} y2={vy} />

            <line x1="126" y1="322" x2="196" y2="322" />
            <line x1="196" y1="322" x2={vx} y2={vy} />

            <line x1="126" y1="366" x2="196" y2="366" />
            <line x1="196" y1="366" x2={vx} y2={vy} />

            <line x1="126" y1="410" x2="196" y2="410" />
            <line x1="196" y1="410" x2={vx} y2={vy} />

            <line x1="126" y1="454" x2="196" y2="454" />
            <line x1="196" y1="454" x2={vx} y2={vy} />

            <line x1="126" y1="498" x2="196" y2="498" />
            <line x1="196" y1="498" x2={vx} y2={vy} />

            {/* Vehicle -> KeyNumber, Branch, LegalEntity, TaxPercentage, PaymentMethod */}
            <line x1={vx + 45} y1={vy} x2="500" y2="112" />
            <line x1="500" y1="112" x2="574" y2="112" />

            <line x1={vx + 45} y1={vy} x2="500" y2="156" />
            <line x1="500" y1="156" x2="574" y2="156" />

            <line x1={vx + 45} y1={vy} x2="500" y2="200" />
            <line x1="500" y1="200" x2="574" y2="218" />

            <line x1={vx + 45} y1={vy} x2="500" y2="236" />
            <line x1="500" y1="236" x2="574" y2="218" />

            <line x1={vx + 45} y1={vy} x2="508" y2="274" />
            <line x1="508" y1="274" x2="584" y2="292" />

            <line x1={vx + 45} y1={vy} x2="508" y2="310" />
            <line x1="508" y1="310" x2="584" y2="292" />

            <line x1={vx + 45} y1={vy} x2="508" y2="366" />
            <line x1="508" y1="366" x2="584" y2="384" />

            <line x1={vx + 45} y1={vy} x2="508" y2="402" />
            <line x1="508" y1="402" x2="584" y2="384" />

            {/* LegalEntity -> City -> Country -> DocumentCountryRegion */}
            <line x1="668" y1="218" x2="722" y2="148" />
            <line x1="722" y1="148" x2="790" y2="148" />

            <line x1="668" y1="218" x2="722" y2="232" />
            <line x1="722" y1="232" x2="790" y2="232" />

            <line x1="834" y1="162" x2="834" y2="218" />
            <line x1="878" y1="232" x2="948" y2="232" />
            <line x1="948" y1="232" x2="1014" y2="232" />

            {/* PaymentMethod -> BankAccountRule / BankFileFormat / CashBookSettings / BankFileImport */}
            <line x1="686" y1="384" x2="740" y2="324" />
            <line x1="740" y1="324" x2="808" y2="324" />

            <line x1="686" y1="384" x2="740" y2="368" />
            <line x1="740" y1="368" x2="808" y2="368" />

            <line x1="686" y1="384" x2="740" y2="412" />
            <line x1="740" y1="412" x2="808" y2="412" />

            <line x1="686" y1="384" x2="740" y2="456" />
            <line x1="740" y1="456" x2="808" y2="456" />

            {/* User connections (widened for full names) */}
            <line x1="924" y1="368" x2="988" y2="368" />
            <line x1="988" y1="368" x2="1050" y2="412" />
            <line x1="924" y1="456" x2="988" y2="456" />
            <line x1="988" y1="456" x2="1050" y2="412" />

            <line x1="1110" y1="412" x2="1156" y2="366" />
            <line x1="1156" y1="366" x2="1216" y2="366" />

            <line x1="1110" y1="412" x2="1156" y2="412" />
            <line x1="1156" y1="412" x2="1216" y2="412" />

            <line x1="1110" y1="412" x2="1156" y2="458" />
            <line x1="1156" y1="458" x2="1216" y2="458" />

            {/* User -> EInvoice, SavedDocument, DocumentTemplate, DocumentTemplateFile */}
            <path d="M 1062 426 L 1062 544 L 642 544 L 642 666" />
            <path d="M 1072 426 L 1072 582 L 542 582 L 542 666" />

            <path d="M 1082 426 L 1082 608 L 836 608 L 836 638" />
            <path d="M 1090 426 L 1090 608 L 938 608 L 938 638" />
            <path d="M 1098 426 L 1098 608 L 1040 608 L 1040 638" />
            <path d="M 1106 426 L 1106 608 L 1144 608 L 1144 638" />

            <path d="M 836 666 L 716 740" />
            <path d="M 938 666 L 716 740" />
            <path d="M 1040 666 L 716 740" />
            <path d="M 1144 666 L 910 740" />

            {/* Vehicle -> VehicleExpenseEarning & Transaction */}
            <line x1={vx - 10} y1={vy + 16} x2="266" y2="518" />
            <line x1="266" y1="518" x2="210" y2="578" />

            <line x1={vx + 8} y1={vy + 16} x2="366" y2="518" />
            <line x1="366" y1="518" x2="366" y2="578" />

            {/* VehicleExpenseEarning -> TaxPercentage */}
            <path d="M 272 592 L 458 592 L 458 292 L 584 292" />

            {/* VehicleExpenseEarning -> Category & Subcategory */}
            <line x1="176" y1="606" x2="146" y2="664" />
            <line x1="146" y1="664" x2="146" y2="740" />
            <line x1="224" y1="606" x2="256" y2="664" />
            <line x1="256" y1="664" x2="294" y2="740" />

            {/* Transaction -> PaymentMethod, Category, Subcategory, Currency */}
            <path d="M 398 578 L 424 494 L 584 392" />

            <line x1="340" y1="606" x2="328" y2="664" />
            <line x1="328" y1="664" x2="184" y2="740" />

            <line x1="372" y1="606" x2="378" y2="696" />
            <line x1="378" y1="696" x2="336" y2="740" />

            <line x1="412" y1="592" x2="438" y2="638" />
            <line x1="438" y1="638" x2="438" y2="682" />

            {/* Category -> Subcategory */}
            <line x1="196" y1="754" x2="236" y2="754" />
            <line x1="236" y1="754" x2="276" y2="754" />

            {/* Vehicle -> SavedDocument & EInvoice */}
            <line x1={vx + 22} y1={vy + 16} x2="508" y2="554" />
            <line x1="508" y1="554" x2="528" y2="666" />

            <line x1={vx + 36} y1={vy + 16} x2="642" y2="554" />
            <line x1="642" y1="554" x2="642" y2="666" />

            {/* EInvoice self-loop cancels */}
            <path d="M 654 666 L 654 624 L 720 624 L 720 680 L 682 680" />

            {/* SavedDocument -> DocumentTemplate */}
            <line x1="528" y1="694" x2="528" y2="740" />
            <line x1="528" y1="740" x2="616" y2="740" />

            {/* DocumentTemplate self-loop replaces */}
            <path d="M 632 754 L 632 802 L 560 802 L 560 740 L 616 740" />

            {/* DocumentTemplate -> DocumentTemplateFile */}
            <line x1="716" y1="740" x2="782" y2="740" />
            <line x1="782" y1="740" x2="848" y2="740" />

            {/* DocumentTemplate -> DocumentButtonItem -> DocumentButton */}
            <line x1="680" y1="754" x2="680" y2="790" />
            <line x1="680" y1="790" x2="680" y2="824" />
            <line x1="738" y1="838" x2="796" y2="838" />
            <line x1="796" y1="838" x2="854" y2="838" />
          </g>

          {/* Cardinality Labels (stroked for zero overlap) */}
          <CardLabel x={138} y={107} text="1" />
          <CardLabel x={264} y={176} text="N" />
          <CardLabel x={58} y={136} text="1" />
          <CardLabel x={58} y={168} text="N" />
          <CardLabel x={138} y={185} text="1" />
          <CardLabel x={138} y={229} text="1" />
          <CardLabel x={138} y={273} text="1" />
          <CardLabel x={138} y={317} text="1" />
          <CardLabel x={138} y={361} text="1" />
          <CardLabel x={138} y={405} text="1" />
          <CardLabel x={138} y={449} text="0,1" />
          <CardLabel x={138} y={493} text="N" />
          <CardLabel x={264} y={376} text="N" />

          <CardLabel x={558} y={107} text="0,1" />
          <CardLabel x={558} y={151} text="0,1" />
          <CardLabel x={558} y={197} text="0,1" />
          <CardLabel x={558} y={232} text="0,1" />
          <CardLabel x={568} y={276} text="0,1" />
          <CardLabel x={568} y={308} text="0,1" />
          <CardLabel x={568} y={368} text="0,1" />
          <CardLabel x={568} y={400} text="0,1" />
          <CardLabel x={442} y={195} text="1" />
          <CardLabel x={442} y={215} text="N" />

          <CardLabel x={774} y={143} text="0,1" />
          <CardLabel x={774} y={227} text="0,1" />
          <CardLabel x={822} y={176} text="N" />
          <CardLabel x={822} y={210} text="1" />
          <CardLabel x={894} y={227} text="1" />
          <CardLabel x={998} y={227} text="0,1" />

          <CardLabel x={792} y={319} text="N" />
          <CardLabel x={792} y={363} text="N" />
          <CardLabel x={792} y={407} text="N" />
          <CardLabel x={792} y={451} text="N" />
          <CardLabel x={702} y={342} text="0,1" />

          <CardLabel x={936} y={363} text="N" />
          <CardLabel x={936} y={451} text="N" />
          <CardLabel x={1034} y={392} text="0,1" />
          <CardLabel x={1034} y={432} text="0,1" />
          <CardLabel x={1202} y={361} text="N" />
          <CardLabel x={1202} y={407} text="N" />
          <CardLabel x={1202} y={453} text="N" />

          <CardLabel x={224} y={562} text="N" />
          <CardLabel x={356} y={562} text="N" />
          <CardLabel x={468} y={586} text="N" />
          <CardLabel x={570} y={298} text="0,1" />
          <CardLabel x={432} y={544} text="N" />
          <CardLabel x={570} y={398} text="0,1" />
          <CardLabel x={158} y={726} text="0,1" />
          <CardLabel x={286} y={726} text="0,1" />
          <CardLabel x={342} y={726} text="0,1" />
          <CardLabel x={426} y={672} text="0,1" />
          <CardLabel x={206} y={749} text="1" />
          <CardLabel x={268} y={749} text="N" />

          <CardLabel x={520} y={656} text="N" />
          <CardLabel x={634} y={656} text="N" />
          <CardLabel x={644} y={644} text="1" />
          <CardLabel x={706} y={674} text="0,1" />
          <CardLabel x={520} y={728} text="N" />
          <CardLabel x={604} y={734} text="1" />
          <CardLabel x={548} y={778} text="1" />
          <CardLabel x={622} y={778} text="0,1" />
          <CardLabel x={728} y={735} text="1" />
          <CardLabel x={834} y={735} text="N" />
          <CardLabel x={668} y={768} text="1" />
          <CardLabel x={668} y={814} text="N" />
          <CardLabel x={748} y={833} text="N" />
          <CardLabel x={844} y={833} text="1" />

          {/* Top standalone entities (Business & config) - Group 01 Slate */}
          <ChenEntity x={174} y={20} w={110} label="MobileDeSettings" borderColor="#475569" />
          <ChenEntity x={294} y={20} w={122} label="SaleInvoiceCounter" borderColor="#475569" />
          <ChenEntity x={426} y={20} w={102} label="DocumentField" borderColor="#475569" />
          <ChenEntity x={300} y={56} w={100} h={30} label="Business" primary />

          {/* Core Vehicle Hub - Group 02 Steel Blue */}
          <ChenEntity x={vx - 45} y={vy - 16} w={90} h={32} label="Vehicle" primary />

          {/* Left column entities - Group 02 Steel Blue */}
          <ChenEntity x={16} y={98} w={110} label="Manufacturer" borderColor="#2B5B84" />
          <ChenEntity x={16} y={176} w={110} label="ManufacturerModel" borderColor="#2B5B84" />
          <ChenEntity x={16} y={220} w={110} label="VehicleType" borderColor="#2B5B84" />
          <ChenEntity x={16} y={264} w={110} label="BodyType" borderColor="#2B5B84" />
          <ChenEntity x={16} y={308} w={110} label="Color" borderColor="#2B5B84" />
          <ChenEntity x={16} y={352} w={110} label="DoorsChoice" borderColor="#2B5B84" />
          <ChenEntity x={16} y={396} w={110} label="FuelType" borderColor="#2B5B84" />
          <ChenEntity x={16} y={440} w={110} label="DamageType" borderColor="#2B5B84" />
          <ChenEntity x={16} y={484} w={110} label="VehicleListingImage" borderColor="#2B5B84" />

          {/* Left diamonds */}
          <ChenRel cx={70} cy={151} label="model of" />
          <ChenRel cx={196} cy={112} label="made by" />
          <ChenRel cx={196} cy={190} label="is model" />
          <ChenRel cx={196} cy={234} label="is type" />
          <ChenRel cx={196} cy={278} label="has body" />
          <ChenRel cx={196} cy={322} label="has color" />
          <ChenRel cx={196} cy={366} label="has doors" />
          <ChenRel cx={196} cy={410} label="runs on" />
          <ChenRel cx={196} cy={454} label="has damage" />
          <ChenRel cx={196} cy={498} label="has image" />

          {/* Center-right entities */}
          <ChenEntity x={574} y={98} w={94} label="KeyNumber" borderColor="#475569" />
          <ChenEntity x={574} y={142} w={94} label="Branch" borderColor="#475569" />
          <ChenEntity x={574} y={204} w={94} label="LegalEntity" borderColor="#475569" />
          <ChenEntity x={584} y={278} w={102} label="TaxPercentage" borderColor="#0F766E" />
          <ChenEntity x={584} y={370} w={102} label="PaymentMethod" borderColor="#0F766E" />

          <ChenRel cx={500} cy={112} label="has key" />
          <ChenRel cx={500} cy={156} label="stored at" />
          <ChenRel cx={500} cy={200} label="bought from" />
          <ChenRel cx={500} cy={236} label="sold to" />
          <ChenRel cx={508} cy={274} label="buy tax" />
          <ChenRel cx={508} cy={310} label="sale tax" />
          <ChenRel cx={508} cy={366} label="buy method" />
          <ChenRel cx={508} cy={402} label="sale method" />

          {/* Geography - Group 01 Slate */}
          <ChenEntity x={790} y={134} w={88} label="City" borderColor="#475569" />
          <ChenEntity x={790} y={218} w={88} label="Country" borderColor="#475569" />
          <ChenEntity x={1014} y={218} w={140} label="DocumentCountryRegion" borderColor="#475569" />
          <ChenRel cx={722} cy={148} label="entity city" />
          <ChenRel cx={722} cy={232} label="entity country" />
          <ChenRel cx={834} cy={190} label="city in" />
          <ChenRel cx={948} cy={232} label="country region" />

          {/* Bank & CashBook - Group 03 Muted Teal */}
          <ChenEntity x={808} y={310} w={116} label="BankAccountRule" borderColor="#0F766E" />
          <ChenEntity x={808} y={354} w={116} label="BankFileFormat" borderColor="#0F766E" />
          <ChenEntity x={808} y={398} w={116} label="CashBookSettings" borderColor="#0F766E" />
          <ChenEntity x={808} y={442} w={116} label="BankFileImport" borderColor="#0F766E" />
          <ChenRel cx={740} cy={324} label="rule method" />
          <ChenRel cx={740} cy={368} label="format method" />
          <ChenRel cx={740} cy={412} label="cashbook method" />
          <ChenRel cx={740} cy={456} label="import method" />

          {/* User hub & right entities - Group 01 Slate */}
          <ChenEntity x={1050} y={398} w={60} h={30} label="User" primary />
          <ChenRel cx={988} cy={368} label="created by" />
          <ChenRel cx={988} cy={456} label="imported by" />

          <ChenEntity x={1216} y={352} w={128} label="ActivityLog" borderColor="#475569" />
          <ChenEntity x={1216} y={398} w={128} label="AuthActionRequest" borderColor="#475569" />
          <ChenEntity x={1216} y={444} w={128} label="DocumentBrandKit" borderColor="#475569" />
          <ChenRel cx={1156} cy={366} label="logs" />
          <ChenRel cx={1156} cy={412} label="requests" />
          <ChenRel cx={1156} cy={458} label="updated by" />

          {/* Expense & Transaction - Group 03 Muted Teal */}
          <ChenEntity x={140} y={578} w={132} label="VehicleExpenseEarning" borderColor="#0F766E" />
          <ChenEntity x={320} y={578} w={92} label="Transaction" borderColor="#0F766E" />
          <ChenEntity x={120} y={740} w={76} label="Category" borderColor="#0F766E" />
          <ChenEntity x={276} y={740} w={88} label="Subcategory" borderColor="#0F766E" />
          <ChenEntity x={402} y={682} w={72} label="Currency" borderColor="#0F766E" />

          <ChenRel cx={266} cy={518} label="has cost/earning" />
          <ChenRel cx={366} cy={518} label="has payment" />
          <ChenRel cx={424} cy={494} label="tx method" />
          <ChenRel cx={458} cy={436} label="ve tax" />
          <ChenRel cx={146} cy={664} label="ve category" />
          <ChenRel cx={256} cy={664} label="ve subcat" />
          <ChenRel cx={328} cy={664} label="tx category" />
          <ChenRel cx={378} cy={696} label="tx subcat" />
          <ChenRel cx={438} cy={638} label="tx currency" />
          <ChenRel cx={236} cy={754} label="subcat of" />

          {/* Documents & E-Invoicing - Group 04 Muted Indigo */}
          <ChenEntity x={480} y={666} w={98} label="SavedDocument" borderColor="#4338CA" />
          <ChenEntity x={604} y={666} w={78} label="EInvoice" borderColor="#4338CA" />
          <ChenEntity x={616} y={726} w={100} label="DocumentTemplate" borderColor="#4338CA" />
          <ChenEntity x={848} y={726} w={124} label="DocumentTemplateFile" borderColor="#4338CA" />
          <ChenEntity x={624} y={824} w={114} label="DocumentButtonItem" borderColor="#4338CA" />
          <ChenEntity x={854} y={824} w={102} label="DocumentButton" borderColor="#4338CA" />

          <ChenRel cx={508} cy={554} label="saved for" />
          <ChenRel cx={642} cy={554} label="e-invoice for" />
          <ChenRel cx={720} cy={624} label="cancels" />
          <ChenRel cx={528} cy={712} label="uses template" />
          <ChenRel cx={560} cy={802} label="replaces" />
          <ChenRel cx={782} cy={740} label="has file" />
          <ChenRel cx={680} cy={790} label="item template" />
          <ChenRel cx={796} cy={838} label="button has" />

          {/* User -> Docs diamonds */}
          <ChenRel cx={862} cy={544} label="created by" />
          <ChenRel cx={862} cy={582} label="printed by" />
          <ChenRel cx={836} cy={652} label="created by" />
          <ChenRel cx={938} cy={652} label="updated by" />
          <ChenRel cx={1040} cy={652} label="assessed by" />
          <ChenRel cx={1144} cy={652} label="uploaded by" />

          {/* Bottom Legend Bar */}
          <g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#334155">
            <rect x="190" y="876" width="11" height="11" fill="#334155" />
            <text x="208" y="885">Tenancy &amp; Business Ops</text>

            <rect x="424" y="876" width="11" height="11" fill="#2B5B84" />
            <text x="442" y="885">Vehicle Inventory &amp; Specs</text>

            <rect x="678" y="876" width="11" height="11" fill="#0F766E" />
            <text x="696" y="885">Banking, Transactions &amp; Cash Flow</text>

            <rect x="976" y="876" width="11" height="11" fill="#4338CA" />
            <text x="994" y="885">Documents &amp; E-Invoicing</text>
          </g>
        </svg>
      </div>
    </div>
  );
}

function EcommerceArchitectureSvg() {
  const group1 = [
    { y: 74, title: 'Vue 3 SPA', detail: 'Pinia · Router · AR RTL / EN LTR', stroke: '#94A3B8', fill: '#FFFFFF', sw: 1 },
    { y: 150, title: 'Express API', detail: '19 strict TS + 6 legacy JS controllers', stroke: '#0F172A', fill: '#F8F9FA', sw: 1.5 },
    { y: 230, title: 'Multer + Sharp', detail: 'Image resizing · PDF uploads', stroke: '#94A3B8', fill: '#FFFFFF', sw: 1 },
    { y: 306, title: 'MongoDB / PostgreSQL', detail: '{k,v} specs · snapshots · warehouses', stroke: '#94A3B8', fill: '#FFFFFF', sw: 1 },
  ];

  const group2 = [
    { y: 74, title: 'PaymentProvider', detail: 'Moyasar sandbox · Store pickup · Mock' },
    { y: 150, title: 'CarrierProvider', detail: 'OTO sandbox · Manual · Mock' },
    { y: 230, title: 'AddressLookupService', detail: 'SPL National Address · OTO · OSM' },
    { y: 306, title: 'Email & Phone', detail: 'SMTP / SMS · Mock' },
  ];

  const group3 = [
    { y: 74, title: 'Traefik v3.8 + Socket Proxy', detail: 'TLS · login rate limits · POST=0' },
    { y: 150, title: 'ERPNext v16 + Optima ZATCA', detail: 'Accounting · Helpdesk · POS · Tax' },
    { y: 230, title: 'MariaDB 11.8 + Redis', detail: 'amd64 / arm64' },
    { y: 306, title: 'CI/CD & GPG Backups', detail: 'Gitleaks · Trivy · rclone S3 / Azure' },
  ];

  return (
    <svg
      viewBox="0 0 1160 440"
      className="w-full h-auto block"
      role="img"
      aria-label="Storefront and Adapter Architecture"
    >
      <defs>
        <marker id="arrowEcommerce" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="#475569" />
        </marker>
        <marker id="arrowEcommerceStart" viewBox="0 0 10 10" refX="1.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 10 1 L 1 5 L 10 9 z" fill="#475569" />
        </marker>
      </defs>

      {/* Background */}
      <rect x="0" y="0" width="1160" height="440" fill="#FFFFFF" />

      {/* Group 1: STOREFRONT & CORE API */}
      <rect x="24" y="42" width="320" height="370" fill="#FBFBFC" stroke="#0F172A" strokeWidth="1.25" />
      <text x="38" y="61" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fontWeight="700" fill="#0F172A">
        STOREFRONT &amp; CORE API
      </text>
      {group1.map((node) => (
        <g key={node.title}>
          <rect x="44" y={node.y} width="280" height="54" fill={node.fill} stroke={node.stroke} strokeWidth={node.sw} />
          <text x="184" y={node.y + 23} textAnchor="middle" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fill="#0F172A">
            {node.title}
          </text>
          <text x="184" y={node.y + 40} textAnchor="middle" fontSize="8.8" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
            {node.detail}
          </text>
        </g>
      ))}
      <text x="184" y="392" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#64748B">
        Vitest + mongodb-memory-server (12 test files)
      </text>

      {/* Group 2: ADAPTER SEAMS */}
      <rect x="424" y="42" width="320" height="370" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.25" strokeDasharray="6 4" />
      <text x="438" y="61" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fontWeight="700" fill="#64748B">
        ADAPTER SEAMS
      </text>
      {group2.map((node) => (
        <g key={node.title}>
          <rect x="444" y={node.y} width="280" height="54" fill="#FBFBFC" stroke="#64748B" strokeWidth="1" strokeDasharray="4 3" />
          <text x="584" y={node.y + 23} textAnchor="middle" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fill="#0F172A">
            {node.title}
          </text>
          <text x="584" y={node.y + 40} textAnchor="middle" fontSize="8.8" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
            {node.detail}
          </text>
        </g>
      ))}

      {/* Group 3: ERPNEXT V16 GITOPS (PLANNED) */}
      <rect x="816" y="42" width="320" height="370" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.25" strokeDasharray="6 4" />
      <text x="830" y="61" fontSize="9.5" fontFamily="JetBrains Mono, ui-monospace, monospace" fontWeight="700" fill="#64748B">
        ERPNEXT V16 GITOPS (PLANNED)
      </text>
      {group3.map((node) => (
        <g key={node.title}>
          <rect x="836" y={node.y} width="280" height="54" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
          <text x="976" y={node.y + 23} textAnchor="middle" fontSize="11" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fill="#0F172A">
            {node.title}
          </text>
          <text x="976" y={node.y + 40} textAnchor="middle" fontSize="8.8" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#475569">
            {node.detail}
          </text>
        </g>
      ))}

      {/* Group 1 internal solid arrows */}
      <line x1="184" y1="128" x2="184" y2="148" stroke="#475569" strokeWidth="1.25" markerEnd="url(#arrowEcommerce)" />
      <line x1="184" y1="204" x2="184" y2="228" stroke="#475569" strokeWidth="1.25" markerEnd="url(#arrowEcommerce)" />
      <path d="M 44 177 H 34 V 333 H 42" fill="none" stroke="#475569" strokeWidth="1.25" markerEnd="url(#arrowEcommerce)" />

      {/* Express API -> Adapter Seams dashed arrows */}
      <path d="M 324 177 H 390 V 101 H 442" fill="none" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#arrowEcommerce)" />
      <line x1="324" y1="177" x2="442" y2="177" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#arrowEcommerce)" />
      <path d="M 390 177 V 257 H 442" fill="none" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#arrowEcommerce)" />
      <path d="M 390 257 V 333 H 442" fill="none" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#arrowEcommerce)" />
      <rect x="348" y="160" width="56" height="14" fill="#FFFFFF" />
      <text x="376" y="170" textAnchor="middle" fontSize="8.2" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#64748B">
        interface
      </text>

      {/* Express API <-> Group 3 planned sync bidirectional dashed arrow */}
      <path
        d="M 324 190 H 366 V 396 H 780 V 210 H 814"
        fill="none"
        stroke="#475569"
        strokeWidth="1.25"
        strokeDasharray="5 4"
        markerStart="url(#arrowEcommerceStart)"
        markerEnd="url(#arrowEcommerce)"
      />
      <rect x="742" y="388" width="76" height="15" fill="#FFFFFF" />
      <text x="780" y="399" textAnchor="middle" fontSize="8.2" fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#64748B">
        planned sync
      </text>
    </svg>
  );
}

function FairShareSyncSvg() {
  return (
    <svg viewBox="0 0 360 360" className="w-full max-w-lg h-auto mx-auto block" role="img" aria-label="FairShare realtime room sync and settlement flow">
      <defs>
        <marker id="arrowFairShare" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
        </marker>
      </defs>
      <text x="180" y="16" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#64748B">
        REALTIME ROOM SYNC &amp; SETTLEMENT
      </text>
      <rect x="48" y="28" width="264" height="48" fill="#FFFFFF" stroke="#94A3B8" />
      <text x="180" y="48" textAnchor="middle" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700" fill="#0F172A">Browser</text>
      <text x="180" y="64" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#475569">Shareable room link</text>
      <line x1="180" y1="77" x2="180" y2="98" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowFairShare)" />
      <rect x="48" y="99" width="264" height="50" fill="#F8F9FA" stroke="#0F172A" strokeWidth="1.5" />
      <text x="180" y="120" textAnchor="middle" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700" fill="#0F172A">Vue 3 UI</text>
      <text x="180" y="137" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#475569">local ref() + computed()</text>
      <line x1="180" y1="150" x2="180" y2="174" stroke="#475569" strokeWidth="1.2" />
      <line x1="95" y1="174" x2="265" y2="174" stroke="#475569" strokeWidth="1.2" />
      <line x1="95" y1="174" x2="95" y2="195" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowFairShare)" />
      <line x1="265" y1="174" x2="265" y2="195" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowFairShare)" />
      <rect x="18" y="196" width="154" height="55" fill="#FFFFFF" stroke="#94A3B8" />
      <text x="95" y="219" textAnchor="middle" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700" fill="#0F172A">Supabase Realtime</text>
      <text x="95" y="237" textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#475569">WebSocket updates</text>
      <rect x="188" y="196" width="154" height="55" fill="#FFFFFF" stroke="#94A3B8" />
      <text x="265" y="217" textAnchor="middle" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700" fill="#0F172A">PostgreSQL</text>
      <text x="265" y="234" textAnchor="middle" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#475569">Rooms · Members · Items</text>
      <text x="265" y="245" textAnchor="middle" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#475569">ItemConsumptions</text>
      <line x1="173" y1="223" x2="187" y2="223" stroke="#0F172A" strokeWidth="1.2" markerStart="url(#arrowFairShare)" markerEnd="url(#arrowFairShare)" />
      <line x1="265" y1="252" x2="265" y2="278" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowFairShare)" />
      <rect x="188" y="279" width="154" height="48" fill="#F8F9FA" stroke="#CBD5E1" />
      <text x="265" y="299" textAnchor="middle" fontSize="9" fontFamily="Inter, sans-serif" fontWeight="700" fill="#0F172A">Triggers &amp; RLS</text>
      <text x="265" y="315" textAnchor="middle" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fill="#475569">derived state · access rules</text>
      <rect x="18" y="279" width="154" height="48" fill="#FFFFFF" stroke="#94A3B8" />
      <text x="95" y="299" textAnchor="middle" fontSize="9" fontFamily="Inter, sans-serif" fontWeight="700" fill="#0F172A">Greedy Settlement</text>
      <text x="95" y="315" textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#475569">O(n log n) transfer plan</text>
      <path d="M 95 150 L 8 150 L 8 303 L 17 303" fill="none" stroke="#475569" strokeWidth="1.1" strokeDasharray="3 3" markerEnd="url(#arrowFairShare)" />
    </svg>
  );
}

function ErdTableBox({
  x,
  y,
  w,
  title,
  rows,
}: {
  x: number;
  y: number;
  w: number;
  title: string;
  rows: Array<{ name: string; type: string; key?: 'PK' | 'FK' }>;
}) {
  const headerH = 28;
  const rowH = 22;
  const h = headerH + rows.length * rowH + 6;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
      <rect x={x} y={y} width={w} height={headerH} fill="#0F172A" />
      <text x={x + 12} y={y + 18} fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#FFFFFF">
        {title}
      </text>
      {rows.map((row, idx) => {
        const ry = y + headerH + 17 + idx * rowH;
        return (
          <g key={row.name}>
            {idx > 0 && <line x1={x} y1={ry - 15} x2={x + w} y2={ry - 15} stroke="#F1F5F9" strokeWidth="1" />}
            <text x={x + 12} y={ry} fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight={row.key === 'PK' ? '700' : '400'} fill="#0F172A">
              {row.name}
              {row.key && (
                <tspan fontSize="8" fill="#64748B" dx="6">
                  {row.key}
                </tspan>
              )}
            </text>
            <text x={x + w - 12} y={ry} textAnchor="end" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#475569">
              {row.type}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function FairShareErdSvg() {
  return (
    <svg viewBox="0 0 820 370" className="w-full h-auto block" role="img" aria-label="FairShare entity relationship diagram">
      {/* Relationships (drawn behind boxes) */}
      {/* Item.id (1) -> ItemProportions.item_id (N) */}
      <path d="M 254 236 L 284 236 L 284 89 L 254 89" fill="none" stroke="#475569" strokeWidth="1.2" />
      <line x1="264" y1="230" x2="264" y2="242" stroke="#0F172A" strokeWidth="1.2" />
      <path d="M 264 89 L 254 84 M 264 89 L 254 94" fill="none" stroke="#0F172A" strokeWidth="1.2" />

      {/* Member.id (1) -> ItemProportions.member_id (N) */}
      <path d="M 410 79 L 332 79 L 332 111 L 254 111" fill="none" stroke="#475569" strokeWidth="1.2" />
      <line x1="400" y1="73" x2="400" y2="85" stroke="#0F172A" strokeWidth="1.2" />
      <path d="M 264 111 L 254 106 M 264 111 L 254 116" fill="none" stroke="#0F172A" strokeWidth="1.2" />

      {/* Member.id (1) -> Item.payer_id (N) */}
      <path d="M 358 79 L 358 302 L 254 302" fill="none" stroke="#475569" strokeWidth="1.2" />
      <path d="M 264 302 L 254 297 M 264 302 L 254 307" fill="none" stroke="#0F172A" strokeWidth="1.2" />

      {/* Room.id (1) -> ItemProportions.room_id (N) & Item.room_id (N) */}
      <path d="M 576 289 L 516 289 L 516 155 L 254 155" fill="none" stroke="#475569" strokeWidth="1.2" />
      <path d="M 516 289 L 516 324 L 254 324" fill="none" stroke="#475569" strokeWidth="1.2" />
      <line x1="566" y1="283" x2="566" y2="295" stroke="#0F172A" strokeWidth="1.2" />
      <path d="M 264 155 L 254 150 M 264 155 L 254 160" fill="none" stroke="#0F172A" strokeWidth="1.2" />
      <path d="M 264 324 L 254 319 M 264 324 L 254 329" fill="none" stroke="#0F172A" strokeWidth="1.2" />

      {/* Room.id (1) -> Member.room_id (N) */}
      <path d="M 686 244 L 686 123 L 620 123" fill="none" stroke="#475569" strokeWidth="1.2" />
      <line x1="680" y1="234" x2="692" y2="234" stroke="#0F172A" strokeWidth="1.2" />
      <path d="M 630 123 L 620 118 M 630 123 L 620 128" fill="none" stroke="#0F172A" strokeWidth="1.2" />

      {/* Table Boxes */}
      <ErdTableBox
        x={24}
        y={22}
        w={230}
        title="ItemProportions"
        rows={[
          { name: 'id', type: 'uuid', key: 'PK' },
          { name: 'item_id', type: 'uuid', key: 'FK' },
          { name: 'member_id', type: 'uuid', key: 'FK' },
          { name: 'proportion', type: 'number' },
          { name: 'room_id', type: 'uuid', key: 'FK' },
        ]}
      />

      <ErdTableBox
        x={24}
        y={191}
        w={230}
        title="Item"
        rows={[
          { name: 'id', type: 'uuid', key: 'PK' },
          { name: 'name', type: 'string' },
          { name: 'price', type: 'float4' },
          { name: 'payer_id', type: 'uuid', key: 'FK' },
          { name: 'room_id', type: 'uuid', key: 'FK' },
        ]}
      />

      <ErdTableBox
        x={410}
        y={34}
        w={210}
        title="Member"
        rows={[
          { name: 'id', type: 'uuid', key: 'PK' },
          { name: 'name', type: 'string' },
          { name: 'room_id', type: 'uuid', key: 'FK' },
        ]}
      />

      <ErdTableBox
        x={576}
        y={244}
        w={220}
        title="Room"
        rows={[{ name: 'id', type: 'uuid', key: 'PK' }]}
      />
    </svg>
  );
}

function FlowEvalWidget() {
  const [featureLimit, setFeatureLimit] = useState(20);
  const [hoveredCell, setHoveredCell] = useState<{ row: number; column: number } | null>(null);
  const [mobileConfusionRow, setMobileConfusionRow] = useState(0);
  const modelMetrics = [
    { key: 'macroF1', label: 'Macro F1', color: '#0F172A' },
    { key: 'accuracy', label: 'Accuracy', color: '#475569' },
    { key: 'weightedF1', label: 'Weighted F1', color: '#94A3B8' },
  ] as const;
  const plotX = 52;
  const plotY = 38;
  const plotWidth = 684;
  const plotHeight = 150;
  const fiMin = 0;
  const fiMax = 0.6;
  const selectedCell = hoveredCell
    ? FLOW_CONFUSION_MATRIX[hoveredCell.row][hoveredCell.column]
    : undefined;
  const selectedRow = hoveredCell
    ? FLOW_CONFUSION_MATRIX[hoveredCell.row]
    : undefined;
  const selectedSupport = selectedRow?.reduce((sum, count) => sum + count, 0);
  const mobileSelectedRow = FLOW_CONFUSION_MATRIX[mobileConfusionRow];
  const mobileSelectedSupport = mobileSelectedRow.reduce((sum, count) => sum + count, 0);

  return (
    <div className="space-y-6 mt-8">
      <div className="border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 pb-3 mb-4 border-b border-slate-100">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
            Model Evaluation (186-file stratified test set, 66 features)
          </span>
        </div>
        <div className="hidden md:block">
          <svg viewBox="0 0 760 240" className="w-full h-auto block" role="img" aria-label="Grouped bar chart comparing Macro F1, accuracy, and weighted F1 for three classifiers">
            {modelMetrics.map((metric, index) => (
              <g key={metric.key}>
                <rect x={52 + index * 160} y="10" width="10" height="10" fill={metric.color} />
                <text x={68 + index * 160} y="19" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#475569">
                  {metric.label}
                </text>
              </g>
            ))}
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
              const y = plotY + plotHeight * (1 - tick);
              return (
                <g key={tick}>
                  <line x1={plotX} y1={y} x2={plotX + plotWidth} y2={y} stroke={tick === 0 ? '#CBD5E1' : '#E2E8F0'} strokeWidth="1" />
                  <text x={plotX - 10} y={y + 4} textAnchor="end" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#64748B">
                    {tick.toFixed(2)}
                  </text>
                </g>
              );
            })}
            {FLOW_MODELS.map((m, idx) => {
              const groupWidth = plotWidth / FLOW_MODELS.length;
              const groupCenter = plotX + idx * groupWidth + groupWidth / 2;
              const barWidth = 36;
              const barGap = 10;
              const barsWidth = modelMetrics.length * barWidth + (modelMetrics.length - 1) * barGap;
              return (
                <g key={m.model}>
                  {modelMetrics.map((metric, metricIndex) => {
                    const value = m[metric.key];
                    const x = groupCenter - barsWidth / 2 + metricIndex * (barWidth + barGap);
                    const height = value * plotHeight;
                    const y = plotY + plotHeight - height;
                    return (
                      <g key={metric.key}>
                        <rect x={x} y={y} width={barWidth} height={height} fill={metric.color} />
                        <text x={x + barWidth / 2} y={y - 5} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#0F172A">
                          {value.toFixed(2)}
                        </text>
                      </g>
                    );
                  })}
                  <text x={groupCenter} y={plotY + plotHeight + 24} textAnchor="middle" fontSize="11" fontFamily="Inter, sans-serif" fontWeight={m.selected ? '700' : '500'} fill={m.selected ? '#0F172A' : '#475569'}>
                    {m.model}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="space-y-4 md:hidden" role="img" aria-label="Model evaluation metrics by classifier">
          {FLOW_MODELS.map((model) => (
            <div key={model.model} className="border border-slate-200 p-3">
              <div className="mb-3 flex items-start justify-between gap-2">
                <span className="text-xs font-semibold leading-snug text-slate-900">{model.model}</span>
                {model.selected && <span className="shrink-0 font-mono text-[9px] uppercase tracking-wide text-slate-500">Selected</span>}
              </div>
              <div className="space-y-2.5">
                {modelMetrics.map((metric) => (
                  <div key={metric.key}>
                    <div className="mb-1 flex justify-between gap-3 font-mono text-[10px] text-slate-600">
                      <span>{metric.label}</span>
                      <span className="tabular-nums text-slate-900">{model[metric.key].toFixed(2)}</span>
                    </div>
                    <div className="h-2 bg-slate-100">
                      <div className="h-full" style={{ width: `${model[metric.key] * 100}%`, backgroundColor: metric.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-5 mt-3 pt-3 border-t border-slate-100 font-mono text-[11px] text-slate-600">
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-2.5 bg-slate-900 inline-block" /> Macro F1 (selection metric)</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-2.5 bg-slate-400 inline-block" /> Accuracy</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-2.5 bg-slate-300 inline-block" /> Weighted F1</span>
        </div>
        <p className="mt-3 border-t border-slate-100 pt-3 font-mono text-[11px] leading-relaxed text-slate-500">
          Logistic Regression (0.76 macro F1) is loaded in file_role_predictor.py with a 0.55 confidence fallback to &quot;other&quot;.
        </p>
      </div>

      <div className="border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 mb-4 border-b border-slate-100">
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
              Logistic Regression Feature Importances (Mean |coef|, 15 Roles)
            </div>
          </div>
          <div className="flex gap-1.5 shrink-0">
            {[20, FEATURE_IMPORTANCES.length].map((limit) => (
              <button
                key={limit}
                type="button"
                aria-pressed={featureLimit === limit}
                onClick={() => setFeatureLimit(limit)}
                className={`font-mono text-[10px] px-2 py-1 border transition-colors ${
                  featureLimit === limit
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-slate-600 border-slate-300 hover:border-slate-900'
                }`}
              >
                {limit === 20 ? 'Top 20' : 'All 66'}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-5 mb-3 font-mono text-[11px] text-slate-600">
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-2.5 bg-[#0f172a] inline-block" /> Mean |coef| across all 15 roles</span>
        </div>
        <div className="max-h-[34rem] overflow-auto">
          <div className="hidden min-w-[720px] md:block">
            <div className="grid grid-cols-[minmax(13rem,1fr)_minmax(18rem,2fr)_5rem] gap-3 items-end pb-2 text-[10px] font-mono text-slate-500">
              <span>Feature</span>
              <div className="relative h-5 border-b border-slate-200">
                {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((tick, index, ticks) => (
                  <span
                    key={tick}
                    className={`absolute ${index === 0 ? 'translate-x-0' : index === ticks.length - 1 ? '-translate-x-full' : '-translate-x-1/2'}`}
                    style={{ left: `${((tick - fiMin) / (fiMax - fiMin)) * 100}%` }}
                  >
                    {tick.toFixed(1)}
                  </span>
                ))}
              </div>
              <span className="text-right whitespace-nowrap">mean |coef|</span>
            </div>
            <div className="space-y-1">
              {FEATURE_IMPORTANCES.slice(0, featureLimit).map(([name, value]) => {
                const width = ((value - fiMin) / (fiMax - fiMin)) * 100;
                return (
                  <div
                    key={name}
                    title={`${name}: ${value.toFixed(6)}`}
                    className="grid grid-cols-[minmax(13rem,1fr)_minmax(18rem,2fr)_5rem] gap-3 items-center text-[11px] font-mono"
                  >
                    <span className="truncate text-slate-700">{name}</span>
                    <div className="relative h-4 bg-slate-50 border border-slate-200/70">
                      {value !== 0 && (
                        <span
                          className="absolute left-0 top-0 bottom-0 bg-[#0f172a]"
                          style={{ width: `${width}%` }}
                        />
                      )}
                    </div>
                    <span className="text-right tabular-nums text-slate-600">{value.toFixed(3)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="space-y-3 md:hidden">
          {FEATURE_IMPORTANCES.slice(0, featureLimit).map(([name, value]) => {
            const width = ((value - fiMin) / (fiMax - fiMin)) * 100;
            return (
              <div key={name} title={`${name}: ${value.toFixed(6)}`}>
                <div className="mb-1 flex items-start justify-between gap-2 font-mono text-[10px]">
                  <span className="min-w-0 break-words leading-snug text-slate-700">{name}</span>
                  <span className="shrink-0 tabular-nums text-slate-600">{value.toFixed(3)}</span>
                </div>
                <div className="relative h-3 bg-slate-50">
                  {value !== 0 && (
                    <span
                      className="absolute left-0 top-0 bottom-0 bg-[#0f172a]"
                      style={{ width: `${width}%` }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <p className="model-note mt-3 border-t border-slate-100 pt-3 font-mono text-[11px] leading-relaxed text-slate-500">
          Weights spread gradually across 66 features rather than relying on one rule, pairing path and import signals with structural counts. This means predictions do not depend on a single naming habit when folder layouts vary across repositories.
        </p>
      </div>

      <div className="border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
              Logistic Regression Confusion Matrix (15 × 15)
            </div>
            <div className="font-mono text-[11px] text-slate-500 mt-1">
              Rows: true label · Columns: predicted label · 143 / 186 correct (0.77)
            </div>
          </div>
        </div>
        <div className="min-h-8 mb-3 flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#F8F9FA] border border-slate-200 font-mono text-[11px] text-slate-600" aria-live="polite">
          {hoveredCell && selectedSupport !== undefined && selectedCell !== undefined ? (
            <>
              <span><strong>True:</strong> {FLOW_CONFUSION_CLASSES[hoveredCell.row]} → <strong>Predicted:</strong> {FLOW_CONFUSION_CLASSES[hoveredCell.column]}</span>
              <span><strong>Count:</strong> {selectedCell} / {selectedSupport} ({((selectedCell / selectedSupport) * 100).toFixed(1)}%)</span>
            </>
          ) : (
            <span>Move pointer over a cell to read true role, predicted role, count, and row percentage.</span>
          )}
        </div>
        <div className="space-y-3 md:hidden">
          <label htmlFor="flow-confusion-class" className="block font-mono text-[11px] text-slate-600">
            Choose a true class to inspect its predictions
          </label>
          <select
            id="flow-confusion-class"
            value={mobileConfusionRow}
            onChange={(event) => setMobileConfusionRow(Number(event.target.value))}
            className="w-full border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900"
          >
            {FLOW_CONFUSION_CLASSES.map((label, index) => (
              <option key={label} value={index}>{label}</option>
            ))}
          </select>
          <p className="font-mono text-[10px] text-slate-500">
            {mobileSelectedSupport} test samples · darker bars indicate more predictions
          </p>
          <div className="space-y-2" aria-label={`Predictions for true class ${FLOW_CONFUSION_CLASSES[mobileConfusionRow]}`}>
            {mobileSelectedRow.map((count, column) => {
              const percentage = mobileSelectedSupport > 0 ? (count / mobileSelectedSupport) * 100 : 0;
              return (
                <div key={FLOW_CONFUSION_CLASSES[column]}>
                  <div className="mb-1 flex items-center justify-between gap-3 font-mono text-[10px]">
                    <span className="min-w-0 break-words text-slate-700">
                      {FLOW_CONFUSION_CLASSES[column]}{column === mobileConfusionRow ? ' · correct' : ''}
                    </span>
                    <span className="shrink-0 tabular-nums text-slate-600">{count} · {percentage.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 bg-slate-100">
                    <div className={`h-full ${column === mobileConfusionRow ? 'bg-slate-900' : 'bg-slate-500'}`} style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="hidden w-full min-w-[840px] border-collapse font-mono text-[10px] md:table" aria-label="15 by 15 Logistic Regression confusion matrix">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 bg-white border border-slate-200 p-1" />
                {FLOW_CONFUSION_CLASSES.map((label, column) => (
                  <th key={label} title={label} className={`whitespace-nowrap border border-slate-200 p-1 text-center font-medium text-slate-600 ${hoveredCell?.column === column ? 'bg-slate-100' : 'bg-[#F8F9FA]'}`}>
                    {FLOW_CONFUSION_TABLE_LABELS[column]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FLOW_CONFUSION_MATRIX.map((row, rowIndex) => {
                const support = row.reduce((sum, count) => sum + count, 0);
                return (
                  <tr key={FLOW_CONFUSION_CLASSES[rowIndex]}>
                    <th title={FLOW_CONFUSION_CLASSES[rowIndex]} className={`sticky left-0 z-10 whitespace-nowrap border border-slate-200 p-1 text-left font-medium text-slate-600 ${hoveredCell?.row === rowIndex ? 'bg-slate-100' : 'bg-[#F8F9FA]'}`}>
                      {FLOW_CONFUSION_TABLE_LABELS[rowIndex]}
                    </th>
                    {row.map((count, column) => {
                      const ratio = count / 21;
                      const rowPercentage = support > 0 ? ((count / support) * 100).toFixed(1) : '0.0';
                      const backgroundColor = count === 0 ? '#FFFFFF' : `rgba(15, 23, 42, ${(0.08 + ratio * 0.84).toFixed(3)})`;
                      const color = ratio > 0.45 ? '#FFFFFF' : count === 0 ? '#CBD5E1' : '#0F172A';
                      const activateCell = () => setHoveredCell({ row: rowIndex, column });
                      return (
                        <td
                          key={`${rowIndex}-${column}`}
                          tabIndex={0}
                          aria-label={`True ${FLOW_CONFUSION_CLASSES[rowIndex]}, predicted ${FLOW_CONFUSION_CLASSES[column]}: ${count} of ${support}, ${rowPercentage}%`}
                          title={`${FLOW_CONFUSION_CLASSES[rowIndex]} → ${FLOW_CONFUSION_CLASSES[column]}: ${count} (${rowPercentage}%)`}
                          onMouseEnter={activateCell}
                          onFocus={activateCell}
                          onBlur={() => setHoveredCell(null)}
                          style={{ backgroundColor, color }}
                          className={`h-8 w-8 border border-slate-200 p-1 text-center outline-none focus:ring-2 focus:ring-inset focus:ring-slate-900 ${rowIndex === column ? 'font-bold' : ''}`}
                        >
                          {count}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 border-t border-slate-100 pt-3 font-mono text-[11px] leading-relaxed text-slate-500">
          <code>core</code>, <code>utility</code>, and <code>other</code> drive 23 of 43 errors, while distinct roles (<code>migration</code>, <code>prediction_model</code>, <code>test</code>) rarely miss. This means errors cluster around overlapping definitions and limited samples rather than weak generalization overall.
        </p>
      </div>
    </div>
  );
}

function CarsEvalWidget() {
  return (
    <div className="space-y-6 mt-8">
      <CarsModelEvaluationCard />
      <CarsFeatureImportanceCard />
    </div>
  );
}

function CarsModelEvaluationCard() {
  return (
    <div className="border border-slate-200 bg-white p-4 sm:p-5">
      <div className="pb-3 mb-4 border-b border-slate-100 font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
        Model Evaluation
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="min-w-0">
          <h3 className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-800">
            Test R² vs. 5-Fold CV R²
          </h3>
          <svg viewBox="0 0 560 276" className="hidden lg:block w-full h-auto" role="img" aria-label="Grouped vertical bars comparing test R squared and 5-fold cross-validation R squared from 0.00 to 1.00">
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
              const y = 194 - tick * 166;
              return (
                <g key={tick}>
                  <line x1={52} y1={y} x2={520} y2={y} stroke="#E2E8F0" strokeWidth="1" />
                  <text x={44} y={y + 3} textAnchor="end" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#64748B">
                    {tick.toFixed(2)}
                  </text>
                </g>
              );
            })}
            {CARS_MODELS.map((model, index) => {
              const x = 94 + index * 93;
              const testHeight = model.r2 * 166;
              const cvHeight = model.cvScore * 166;
              const modelLines = model.model === 'Linear Regression' ? ['Linear', 'Regression'] : model.model === 'Random Forest' ? ['Random', 'Forest'] : [model.model];
              return (
                <g key={model.model}>
                  <rect x={x - 20} y={194 - testHeight} width={18} height={testHeight} fill="#0F172A" />
                  <rect x={x + 2} y={194 - cvHeight} width={18} height={cvHeight} fill="#64748B" />
                  {modelLines.map((line, lineIndex) => (
                    <text key={line} x={x} y={216 + lineIndex * 11} textAnchor="middle" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight={model.selected ? '700' : '500'} fill="#0F172A">
                      {line}
                    </text>
                  ))}
                  <text x={x} y={247} textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#0F172A">
                    {model.r2.toFixed(4)}
                  </text>
                  <text x={x} y={260} textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#475569">
                    {model.cvScore.toFixed(4)}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="space-y-3 lg:hidden">
            {CARS_MODELS.map((model) => (
              <div key={model.model} className="border-b border-slate-100 pb-2.5 last:border-b-0">
                <div className="mb-1.5 flex items-center gap-2 font-sans text-xs font-semibold text-slate-800">
                  <span>{model.model}</span>
                  {model.selected && <span className="border border-slate-700 px-1 py-0.5 font-mono text-[8px] uppercase tracking-wider">Selected</span>}
                </div>
                <div className="grid grid-cols-2 gap-4 font-mono text-[9px]">
                  <div>
                    <div className="mb-1 flex justify-between text-slate-600"><span>Test R²</span><span className="tabular-nums text-slate-700">{model.r2.toFixed(4)}</span></div>
                    <div className="flex h-16 items-end bg-slate-100"><div className="mx-auto w-5 bg-[#0F172A]" style={{ height: `${model.r2 * 100}%` }} /></div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-slate-600"><span>5-Fold CV</span><span className="tabular-nums text-slate-700">{model.cvScore.toFixed(4)}</span></div>
                    <div className="flex h-16 items-end bg-slate-100"><div className="mx-auto w-5 bg-[#64748B]" style={{ height: `${model.cvScore * 100}%` }} /></div>
                  </div>
                </div>
              </div>
            ))}
            <div className="font-mono text-[9px] text-slate-500">Scale: 0.00–1.00</div>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2 font-mono text-[10px] text-slate-600">
            <span className="inline-flex items-center gap-1.5"><span className="w-3 h-2.5 bg-[#0F172A] inline-block" /> Test R²</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-3 h-2.5 bg-[#64748B] inline-block" /> 5-Fold CV R²</span>
            <span className="text-slate-500">Higher is better</span>
          </div>
        </div>

        <div className="min-w-0">
          <h3 className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-800">
            MAE vs. RMSE (INR)
          </h3>
          <svg viewBox="0 0 560 276" className="hidden lg:block w-full h-auto" role="img" aria-label="Grouped vertical bars comparing mean absolute error and root mean squared error from 0 to 600,000 INR">
            {[0, 150000, 300000, 450000, 600000].map((tick) => {
              const y = 194 - (tick / 600000) * 166;
              const label = tick === 0 ? '0' : `${tick / 1000}k`;
              return (
                <g key={tick}>
                  <line x1={52} y1={y} x2={520} y2={y} stroke="#E2E8F0" strokeWidth="1" />
                  <text x={44} y={y + 3} textAnchor="end" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#64748B">
                    {label}
                  </text>
                </g>
              );
            })}
            {CARS_MODELS.map((model, index) => {
              const x = 94 + index * 93;
              const mae = Number(model.mae.replaceAll(',', ''));
              const rmse = Number(model.rmse.replaceAll(',', ''));
              const maeHeight = (mae / 600000) * 166;
              const rmseHeight = (rmse / 600000) * 166;
              const modelLines = model.model === 'Linear Regression' ? ['Linear', 'Regression'] : model.model === 'Random Forest' ? ['Random', 'Forest'] : [model.model];
              return (
                <g key={model.model}>
                  <rect x={x - 20} y={194 - maeHeight} width={18} height={maeHeight} fill="#0F172A" />
                  <rect x={x + 2} y={194 - rmseHeight} width={18} height={rmseHeight} fill="#94A3B8" />
                  {modelLines.map((line, lineIndex) => (
                    <text key={line} x={x} y={216 + lineIndex * 11} textAnchor="middle" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight={model.selected ? '700' : '500'} fill="#0F172A">
                      {line}
                    </text>
                  ))}
                  <text x={x} y={247} textAnchor="middle" fontSize="8.8" fontFamily="JetBrains Mono, monospace" fill="#0F172A">
                    {model.mae}
                  </text>
                  <text x={x} y={260} textAnchor="middle" fontSize="8.8" fontFamily="JetBrains Mono, monospace" fill="#475569">
                    {model.rmse}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="space-y-3 lg:hidden">
            {CARS_MODELS.map((model) => {
              const mae = Number(model.mae.replaceAll(',', ''));
              const rmse = Number(model.rmse.replaceAll(',', ''));
              return (
                <div key={model.model} className="border-b border-slate-100 pb-2.5 last:border-b-0">
                  <div className="mb-1.5 flex items-center gap-2 font-sans text-xs font-semibold text-slate-800">
                    <span>{model.model}</span>
                    {model.selected && <span className="border border-slate-700 px-1 py-0.5 font-mono text-[8px] uppercase tracking-wider">Selected</span>}
                  </div>
                  <div className="grid grid-cols-2 gap-4 font-mono text-[9px]">
                    <div>
                      <div className="mb-1 flex justify-between text-slate-600"><span>MAE</span><span className="tabular-nums text-slate-700">{model.mae}</span></div>
                      <div className="flex h-16 items-end bg-slate-100"><div className="mx-auto w-5 bg-[#0F172A]" style={{ height: `${(mae / 600000) * 100}%` }} /></div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-slate-600"><span>RMSE</span><span className="tabular-nums text-slate-700">{model.rmse}</span></div>
                      <div className="flex h-16 items-end bg-slate-100"><div className="mx-auto w-5 bg-[#94A3B8]" style={{ height: `${(rmse / 600000) * 100}%` }} /></div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="font-mono text-[9px] text-slate-500">Scale: 0–600,000 INR</div>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2 font-mono text-[10px] text-slate-600">
            <span className="inline-flex items-center gap-1.5"><span className="w-3 h-2.5 bg-[#0F172A] inline-block" /> MAE (INR)</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-3 h-2.5 bg-[#94A3B8] inline-block" /> RMSE (INR)</span>
            <span className="text-slate-500">Lower is better</span>
          </div>
        </div>
      </div>

      <p className="mt-4 pt-3 border-t border-slate-100 font-mono text-[10px] leading-relaxed text-slate-500">
        LightGBM selected for highest R² (0.8287), best 5-fold CV stability (0.6602), and lowest MAE/RMSE. 700,000 INR estimate minus MAE = ~601,077 INR conservative ceiling.
      </p>
    </div>
  );
}

function CarsFeatureImportanceCard() {
  return (
    <div className="border border-slate-200 bg-white p-4 sm:p-5" role="group" aria-label="LightGBM feature importances">
      <div className="pb-3 mb-4 border-b border-slate-100">
        <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
          LightGBM Feature Importances (Top 30)
        </div>
      </div>
      <div className="max-h-[34rem] overflow-auto">
        <div className="hidden min-w-[720px] md:block">
          <div className="grid grid-cols-[minmax(13rem,1fr)_minmax(18rem,2fr)_5rem] gap-3 items-end pb-2 text-[10px] font-mono text-slate-500">
            <span>Feature</span>
            <div className="relative h-5 border-b border-slate-200">
              {[0, 150, 300, 450, 600, 750, 900].map((tick, index, ticks) => (
                <span
                  key={tick}
                  className={`absolute ${index === 0 ? 'translate-x-0' : index === ticks.length - 1 ? '-translate-x-full' : '-translate-x-1/2'}`}
                  style={{ left: `${(tick / 900) * 100}%` }}
                >
                  {tick}
                </span>
              ))}
            </div>
            <span className="text-right whitespace-nowrap">importance</span>
          </div>
          <div className="space-y-1">
            {CARS_FEATURE_IMPORTANCES.map(([feature, importance]) => (
              <div
                key={feature}
                title={`${feature}: ${importance}`}
                className="grid grid-cols-[minmax(13rem,1fr)_minmax(18rem,2fr)_5rem] gap-3 items-center text-[11px] font-mono"
              >
                <span className="truncate text-slate-700">{feature}</span>
                <div className="relative h-4 bg-slate-50 border border-slate-200/70">
                  <span
                    className="absolute left-0 top-0 bottom-0 bg-[#0f172a]"
                    style={{ width: `${(importance / 900) * 100}%` }}
                  />
                </div>
                <span className="text-right tabular-nums text-slate-600">{importance}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3 md:hidden">
          {CARS_FEATURE_IMPORTANCES.map(([feature, importance]) => (
            <div key={feature} title={`${feature}: ${importance}`}>
              <div className="mb-1 flex items-start justify-between gap-2 font-mono text-[10px]">
                <span className="min-w-0 break-words leading-snug text-slate-700">{feature}</span>
                <span className="shrink-0 tabular-nums text-slate-600">{importance}</span>
              </div>
              <div className="relative h-3 bg-slate-50">
                <span
                  className="absolute left-0 top-0 bottom-0 bg-[#0f172a]"
                  style={{ width: `${(importance / 900) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 border-t border-slate-100 pt-3 font-mono text-[11px] leading-relaxed text-slate-500">
        LightGBM relies most on <code>km</code> (835), <code>km_per_year</code> (741), and <code>myear</code> (611), followed by efficiency and vehicle specs, with multi-hot equipment tags ranked much lower.
      </p>
    </div>
  );
}
