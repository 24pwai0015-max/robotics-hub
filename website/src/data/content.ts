export const repository = 'https://github.com/24pwai0015-max/robotics-hub';
export const source = (path: string) => `${repository}/blob/main/${path}`;
export const navigation = [
  ['/', 'Overview'], ['/learning-lab', 'Learning'], ['/animations', 'Visual lab'], ['/projects', 'Experiments'],
  ['/journey', 'Progress'], ['/system', 'System'], ['/architecture', 'Architecture'],
  ['/builder', 'Builder'], ['/connect', 'Connect'],
] as const;

export const topics = [
  {
    title: 'Robotics foundations', domain: 'robotics_fundamentals', items: [
      ['introduction', 'Introduction to robotics'], ['robot_anatomy', 'Robot anatomy and architecture'],
      ['robot_types', 'Robot classifications'], ['joints_and_degrees_of_freedom', 'Joints and degrees of freedom'],
      ['actuators', 'Actuators and locomotion'], ['sensors', 'Sensors and perception'],
      ['concept_design', 'Concept design and synthesis'],
    ],
  },
  {
    title: 'Electronics', domain: 'electronics', items: [
      ['electrical_fundamentals', 'Electrical fundamentals'], ['voltage_current_and_power', 'Voltage, current and power'],
      ['ohms_law', "Ohm’s law"], ['electronic_components', 'Electronic components'],
      ['breadboard_connections', 'Breadboard connections'], ['circuit_troubleshooting', 'Circuit integration and troubleshooting'],
      ['battery_capacity', 'Battery capacity and series/parallel'], ['multimeter_operation', 'Multimeter operation'],
      ['resistor_networks', 'LED current limiting and resistor networks'],
    ],
  },
  { title: 'Motor control', domain: 'motor_control', items: [['dc_motor_fundamentals', 'DC motor fundamentals']] },
];

export const milestones = [
  ['Studied', 'Robotics foundations', 'Robot anatomy, joints, actuators, sensors, and a conceptual service robot design.'],
  ['Studied', 'Electrical integration', 'Ohm’s law, breadboards, electronic components, power distribution and troubleshooting.'],
  ['Simulated', 'Motor-control model', 'Software-only signed command ramp, reversal interlock, link timeout and reset.'],
  ['Demonstrated', 'LED circuit', 'December 30, 2026. Student-reported LED illumination. Exact wiring and reliable readings pending.'],
  ['Next', 'DC motor fundamentals', 'Identify component ratings and repeat meter readings before powered work.'],
  ['Planned', 'Embedded systems and sensors', 'ESP32 integration, safe motor driver control, feedback and telemetry.'],
  ['Planned', 'Perception and AI', 'Camera, speech, computer vision, navigation, agent planning and bounded physical control.'],
  ['Planned', 'Integrated prototype', 'A feasible final-year project after compatibility, safety and budget review.'],
] as const;

export const subsystems = [
  ['Perception', 'Camera, microphone, ultrasonic, touch and optional IMU', 'Planned; sensor types studied.'],
  ['Planning', 'Speech recognition, NLP, vision, path planning and bounded agent requests', 'Planned; no agent controls hardware.'],
  ['Embedded control', 'ESP32 owned; Raspberry Pi and Arduino are candidates for future roles', 'Board revision unconfirmed; no deployed firmware.'],
  ['Motion', 'DC, servo, stepper and linear actuators; driver and separate rated power', 'Motor and candidate driver owned; software model tested, hardware pending.'],
  ['Power', 'Battery, regulation, current protection and a common signal reference where required', 'NiCd cells owned; final supply and motor ratings unknown.'],
  ['Communication', 'Wi-Fi, Bluetooth, telemetry and optional mobile interface', 'ESP32 capabilities known at family level; system integration planned.'],
] as const;
