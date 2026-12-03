{
  "options": {
    "P1AI": {
      "type": "b",
      "val": true
    } 
  },

  "binhacks": {

    "NoAutoAttacks": {
      "addr": "Rx0B500",
      "code": "C2 0400 CC"
    },

    "JumpFromBossAttack": {
      "addr": "RxE7B0C",
      "code": "E9 [codecave:P2BossAttackToAutoAttack] CC"
    },
    "JumpFromEXAttack": {
      "addr": "RxE811D",
      "code": "E9 [codecave:P2EXAttackToAutoAttack] CC"
    },

    "P2StoryMeterRate": {
      "addr": [
        "RxFB9C0", "RxFB9D1", "RxFB9E2", "RxFB9F3",
        "RxFBA72", "RxFBA83", "RxFBA94", "RxFBAA5",
        "RxFBB24", "RxFBB35", "RxFBB46", "RxFBB57",
        "RxFBBD6", "RxFBBE7", "RxFBBF8", "RxFBC09",
        "RxFBC88", "RxFBC99", "RxFBCAA", "RxFBCBB",
        "RxFBD15", "RxFBD26", "RxFBD37", "RxFBD48"
      ],
      "code": "A0"
    },

    // P2 Meter Rate Uncap
    "P2StoryMeterRateUnCap1": {
      "addr": "Rx149E7E",
      "code": "9090"
    },
    "P2StoryMeterRateUnCap2": {
      "addr": "Rx121577",
      "code": "8BC2 90"
    },

    // Toggle P1 AI
    "StoryP2Input": {
      "enable": "<option:P1AI> == 1",
      "addr": "Rx1222DF",
      "code": "02"
    },
    "StoryP1AI": {
      "enable": "<option:P1AI> == 1",
      "addr": "Rx15840B",
      "code": "01"
    },

    // Toggle P1 No AI
    "StoryNoAIInput": {
      "enable": "<option:P1AI> == 0",
      "addr": "RxFA3A0",
      "code": "909090909090"
    },
    "StoryAllowPlayerInput": {
      "enable": "<option:P1AI> == 0",
      "addr": "RxFB84E",
      "code": "90909090909090909090"
    },

    "StoryP1Input": {
      "addr": "Rx1222D5",
      "code": "00"
    },

    // Vs AI Swap
    "VsP1AI": {
      "addr": "Rx1583D5",
      "code": "01"
    },
    "VsP2Input": {
      "addr": "Rx1583DF",
      "code": "00"
    }
  },

  "codecaves": {
    "AutoAttackTable": {
      "access": "R",
      "code": "\
        06 0B 10 16 1D 25\
        00 00 01 01 FF\
        00 00 01 01 FF\
        00 00 01 00 01 FF\
        00 00 01 00 01 01 FF\
        00 01 00 00 01 00 01 FF\
        00 01 01 00 00 00 01 01 01 FF\
      "
    },

    "P2BossAttackToAutoAttack": {
      "code": "\
        A1 <Rx1D1AB4>\
        3BC3\
        75 6F\
        A1 <Rx1D1AD0>\
        85C0\
        74 66\
        50\
        51\
        A1 <Rx1D1AD4>\
        8B 48 18\
        8B 01\
        8B 40 24\
        FF D0\
        84 C0\
        59\
        58\
        75 4F\
        8B40 34\
        85 C0\
        74 48\
        51\
        8B0D <Rx22BA80>\
        49\
        0FB6 89 <codecave:AutoAttackTable>\
        8B70 04\
        01 F1\
        0FB6 89 <codecave:AutoAttackTable>\
        83 F9 01\
        59\
        75 27\
        8B48 08\
        81C1 E8030000\
        8948 08\
        8B 93 CC000000\
        8B 52 2C\
        83 C2 34\
        8B 02\
        2B 42 F4\
        29 42 F0\
        E9 [RxE83E8]\
        CCCC\
        8B41 38\
        8B48 18\
        E9 [RxE7B12]\
        CC\
      "
    },

    "P2EXAttackToAutoAttack": {
      "code": "\
        A1 <Rx1D1AB4>\
        3BC3\
        75 6A\
        A1 <Rx1D1AD0>\
        85C0\
        74 61\
        50\
        A1 <Rx1D1AD4>\
        8B 48 18\
        8B 01\
        8B 40 24\
        FF D0\
        84 C0\
        58\
        75 4C\
        8B40 34\
        85 C0\
        74 45\
        8B0D <Rx22BA80>\
        49\
        0FB6 89 <codecave:AutoAttackTable>\
        8B70 04\
        01 F1\
        0FB6 89 <codecave:AutoAttackTable>\
        85 C9\
        75 27\
        8B48 08\
        81C1 E8030000\
        8948 08\
        8B 93 CC000000\
        8B 52 2C\
        83 C2 30\
        8B 02\
        2B 42 F8\
        29 42 F4\
        E9 [RxE83E8]\
        CCCC\
        8B0D <Rx22B254> \
        E9 [RxE8123]\
        CC\
      "
    }
  }
}