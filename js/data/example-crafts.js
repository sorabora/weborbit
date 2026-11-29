const exampleCrafts = {
  "little-bob": {
    format: "xopernicus-craft",
    version: 1,
    parts: [
      {
        name: "Capsule",
        x: 0,
        y: -870.0000000000002,
        attachedTo: 1,
        parentNode: "bottom",
      },
      {
        name: "Parachute",
        x: 0,
        y: -1240.0000000000002,
        attachedTo: null,
        parentNode: null,
      },
      {
        name: "Drogue Chute",
        x: -224.03852391233542,
        y: -899.0438855317732,
        attachedTo: null,
        parentNode: null,
      },
      {
        name: "MD Decoupler",
        x: 0,
        y: -390.0000000000007,
        attachedTo: 0,
        parentNode: "bottom",
      },
      {
        name: "Booster",
        booster: { type: "_StoatBooster" },
        x: 0,
        y: 529.9999999999995,
        attachedTo: 3,
        parentNode: "bottom",
      },
    ],
  },
  "big-bertha": {
    format: "xopernicus-craft",
    version: 1,
    parts: [
      { name: "Capsule", x: 0, y: -2950, attachedTo: 1, parentNode: "bottom" },
      {
        name: "Parachute",
        x: 0,
        y: -3320.0000000000005,
        attachedTo: null,
        parentNode: null,
      },
      {
        name: "Drogue Chute",
        x: -224.0385239123357,
        y: -2979.0438855317734,
        attachedTo: null,
        parentNode: null,
      },
      {
        name: "MD Decoupler",
        x: 0,
        y: -2470.0000000000023,
        attachedTo: 0,
        parentNode: "bottom",
      },
      {
        name: "Fuel Tank",
        size: [640, 2560],
        x: 0,
        y: -1029.9999999999989,
        attachedTo: 3,
        parentNode: "bottom",
      },
      {
        name: "Fuel Tank",
        size: [640, 2560],
        x: 0,
        y: 1530.0000000000014,
        attachedTo: 4,
        parentNode: "bottom",
      },
      {
        name: "Engine",
        x: 0,
        y: 3090.0000000000014,
        attachedTo: 5,
        parentNode: "bottom",
      },
    ],
  },
  "Unknown_527's Rocket": {
  "format": "xopernicus-craft",
  "version": 1,
  "parts": [
    {
      "name": "Engine",
      "x": 1.0837504907176708e-11,
      "y": -5449.999999999986,
      "rot": 0,
      "attachedTo": 1,
      "parentNode": "bottom",
      "stage": 0,
      "engine": {
        "type": "_GammaNozzle",
        "pct": 100,
        "size": 100,
        "throat": 100,
        "propellant": "Hydrolox",
        "cycle": "Gas Generator",
        "pressure": 100
      }
    },
    {
      "name": "Hydrolox Tank",
      "x": 1.0837504907176708e-11,
      "y": -6689.999999999991,
      "rot": 0,
      "attachedTo": 2,
      "parentNode": "bottom",
      "stage": 0,
      "size": [
        640,
        1280
      ],
      "fuel": "Hydrolox"
    },
    {
      "name": "MD Decoupler",
      "x": 1.0837504907176708e-11,
      "y": -7489.999999999991,
      "rot": 0,
      "attachedTo": 3,
      "parentNode": "bottom",
      "stage": 0
    },
    {
      "name": "Capsule",
      "x": 1.0837504907176708e-11,
      "y": -7969.999999999996,
      "rot": 0,
      "attachedTo": 4,
      "parentNode": "bottom",
      "stage": 0
    },
    {
      "name": "Parachute",
      "x": 1.0837504907176708e-11,
      "y": -8339.999999999989,
      "rot": 0,
      "attachedTo": null,
      "parentNode": null,
      "stage": 0
    },
    {
      "name": "Drogue Chute",
      "x": -177.51539228206383,
      "y": -8141.611199389278,
      "rot": 0,
      "attachedTo": null,
      "parentNode": null,
      "stage": 0
    },
    {
      "name": "MD Decoupler",
      "x": 1.0837504907176708e-11,
      "y": -4689.999999999991,
      "rot": 0,
      "attachedTo": 0,
      "parentNode": "bottom",
      "stage": 0
    },
    {
      "name": "Engine",
      "x": 1.0837504907176708e-11,
      "y": 1270.0000000000052,
      "rot": 0,
      "attachedTo": 9,
      "parentNode": "bottom",
      "stage": 0,
      "engine": {
        "type": "_BasisINozzle",
        "pct": 100,
        "size": 100,
        "throat": 100,
        "propellant": "Kerolox",
        "cycle": "Gas Generator",
        "pressure": 100
      }
    },
    {
      "name": "Fuel Tank",
      "x": 1.0837504907176708e-11,
      "y": -3169.9999999999877,
      "rot": 0,
      "attachedTo": 14,
      "parentNode": "bottom",
      "stage": 0,
      "size": [
        640,
        2560
      ],
      "fuel": "Kerolox"
    },
    {
      "name": "Fuel Tank",
      "x": 1.0837504907176708e-11,
      "y": -610.0000000000036,
      "rot": 0,
      "attachedTo": 8,
      "parentNode": "bottom",
      "stage": 0,
      "size": [
        640,
        2560
      ],
      "fuel": "Kerolox"
    },
    {
      "name": "MD Decoupler",
      "x": 1.0837504907176708e-11,
      "y": 2029.9999999999916,
      "rot": 0,
      "attachedTo": 7,
      "parentNode": "bottom",
      "stage": 0
    },
    {
      "name": "Booster",
      "x": 1.0837504907176708e-11,
      "y": 5289.999999999987,
      "rot": 0,
      "attachedTo": 10,
      "parentNode": "bottom",
      "stage": 0,
      "booster": {
        "type": "_LongtailBooster",
        "pressure": 60,
        "nozzle": 100,
        "width": 640,
        "height": 5760
      }
    },
    {
      "name": "Booster",
      "x": 640.0000000000045,
      "y": 5289.999999999987,
      "rot": 0,
      "attachedTo": 11,
      "parentNode": "right",
      "stage": 0,
      "booster": {
        "type": "_LongtailBooster",
        "pressure": 60,
        "nozzle": 100,
        "width": 640,
        "height": 5760
      }
    },
    {
      "name": "Booster",
      "x": -640.0000000000045,
      "y": 5289.999999999987,
      "rot": 0,
      "attachedTo": 11,
      "parentNode": "left",
      "stage": 0,
      "booster": {
        "type": "_LongtailBooster",
        "pressure": 60,
        "nozzle": 100,
        "width": 640,
        "height": 5760
      }
    },
    {
      "name": "Turbo Reactionwheel",
      "x": 1.0837504907176708e-11,
      "y": -4489.999999999993,
      "rot": 0,
      "attachedTo": 6,
      "parentNode": "bottom",
      "stage": 0
    }
  ]
}
};
