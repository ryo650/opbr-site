import type { CharacterGuide } from "./type";

// PRE-RELEASE — 2026-12-15. Prepared for the existing Character Guide schema.
// Announced mechanics: English ability slides IMG_6237–IMG_6243 and official X
// showcase (https://x.com/OPBR_official/status/2132440705272545298).
// Media: user-supplied, silent excerpts of the official livestream's development
// gameplay. The three MP4 paths below are planned destinations, not verified assets.
// The ordinary/held Normal Attack candidate clip is intentionally not used.
// All matchup scores and gameplay recommendations are pre-release assessments,
// not live-game test results. Unannounced stats and exact timings are omitted.
// Proposed Gunko catalog ID: holy-knight-st-gunko (Red / EX / Runner).
// The ID is not registered on main as of e58b97e. Register the character and
// portrait, confirm the media assets, and review the tentative Kaku mapping
// before importing this guide into the public registry.

export const stGunkoGuide: CharacterGuide = {
  characterId: "holy-knight-st-gunko",
  notice: {
    title: "Pre-release Guide",
    description:
      "Based on St. Gunko's officially announced abilities ahead of her scheduled release on December 16, 2026 at 05:00 UTC. The gameplay clips show a development version of the game; abilities and visuals may change. Strengths, weaknesses, matchup ratings and gameplay recommendations are predictions, not live-game results. Base stats and unconfirmed attack interactions will be updated after release.",
  },
  guideOverview: {
    title: "St. Gunko Guide",
    description:
      "A Red EX Runner built around rapid map rotation and forcing defenders away from Treasure Areas. Gunko can use Arrow-Arrow state to send enemies back to their Respawn Area, then capture the exposed Treasure. Her SP Capture can challenge occupied flags and apply pressure to a distant enemy Treasure Area at the same time. Her announced ATK-based durability, reactive debuffs and frequent dodges suggest that she could be particularly difficult to stop in the right matchups.",
  },

  quickStrengths: [
    "Excellent potential for rapid rotations: Skill 1 moves to the furthest enemy Treasure Area, and Skill 2 provides sustained movement while held.",
    "Can create capture opportunities without KOing defenders, and SP Capture can pressure two Treasure Areas while resisting common interruptions.",
    "Broad defensive tools and matchup-specific debuffs make several DEF-scaling, Captain and Navy opponents potentially easier to deal with.",
    "Faster dodge recovery and a rewarding Perfect Dodge may help sustain pressure, recover HP and regain a short Arrow-Arrow state.",
  ],
  quickWeaknesses: [
    "Losing Arrow-Arrow state can remove her defender-displacement option until she can regain it.",
    "Both skills have long base cooldowns, and SP Capture depends on building a full Power Gauge through ordinary capture progress.",
    "Ordinary captures do not have the announced enemy-ignoring effect of SP Capture. High damage, survival bypass or effective status effects outside Arrow-Arrow state may still stop her.",
  ],

  strengths: [
    {
      title: "Excellent Mobility Across the Map",
      mechanic:
        "Skill 1 moves Gunko to the furthest enemy Treasure Area if one exists, recovers HP and grants Arrow-Arrow state. Holding Skill 2 lets her travel on a large arrow-shaped construct and attack enemies along the way; the official skill description also grants temporary invincibility after use. The development clips demonstrate a long-distance move into a capture and rapid travel between nearby areas.",
      practicalUse:
        "Gunko should be able to reach exposed or poorly defended flags quickly, escape inefficient fights and force opponents to rotate. Use Skill 1 for long-distance pressure and Skill 2 for nearby rotations. Save a movement skill for a meaningful opening whenever possible: both skills have substantial cooldowns, and Skill 2's exact invincibility window is not yet confirmed.",
    },
    {
      title: "Force Captures and Pressure Multiple Treasures",
      video: "/character-guides/holy-knight-st-gunko/sp-capture.mp4",
      mechanic:
        "In Arrow-Arrow state, holding the Normal Attack button during the first hit changes the second hit into an attack that sends enemies in mid-range to their Respawn Area. In a Treasure Area, Gunko resists Stagger, Down and Knockback; she also nullifies enemy-inflicted immobilizing status effects. SP Capture additionally ignores enemies, allows capture from outside an area within range, resists pulls and interruptions, and instantly completes a capture when the target gauge is at or below 30%. It transforms the furthest enemy Treasure Area for 10 seconds, which can drain that distant gauge if no enemies are present and its gauge is at least 30%. The development clip shows an occupied Treasure being captured from outside the area.",
      practicalUse:
        "Instead of spending time trying to KO a durable defender, land the changed Normal Attack and use the opening to capture. Interruption resistance may also let Gunko commit to that attack under pressure while inside a Treasure Area. Once she has a full Power Gauge, SP Capture can force the defending team to respond to two flags at once. A partial remote drain can set up a later capture, but this does not automatically secure both Treasures and ordinary captures still require clearing the area.",
    },
    {
      title: "Broad Matchup Tools and High Potential Durability",
      mechanic:
        "Incoming enemy damage is calculated using Gunko's ATK instead of DEF, and effects that disregard DEF do not bypass this mechanic. Her announced traits reduce damage by 30% inside a Treasure Area and by 50% at 50% HP or above, with further protection during SP Capture. She survives otherwise fatal damage with 1 HP unless already at exactly 1 HP. When attacked by specific enemies, she can remove ATK increases from Captains or Navy characters, remove DEF increases from enemies who have obtained a Defensive Shield (even after the shield is destroyed), and recover HP from Navy or Solo Boost attackers.",
      practicalUse:
        "Several oppressive opponents may struggle to deal enough damage to stop her while she contests a flag. In particular, weakening a DEF-scaling defender's offensive power could make a capture much safer. Prioritize treasure pressure rather than chasing KOs and maintain HP above the defensive threshold. Damage-reduction-ignoring attacks, survival-bypassing effects, and strong attackers outside her reactive debuff conditions remain important threats; effective damage and reduction stacking must be tested.",
    },
    {
      title: "Frequent Dodges and Recovery",
      mechanic:
        "Gunko has a 100% increase to the cooldown reduction speed of Dodge. A Perfect Dodge triggers a mid-range area attack (200 Power), restores 30% HP and grants Arrow-Arrow (Short) for 6 seconds. Both skills also provide a way to enter Arrow-Arrow state.",
      practicalUse:
        "Frequent dodges may let Gunko keep moving, recover HP and regain her enhanced state between skill uses. Perfect Dodge can help preserve her HP threshold and create another chance to remove a defender. Do not assume the short state's changed Normal Attack rules are identical to the full state: that interaction and its practical timing need live-game confirmation.",
    },
  ],

  weaknesses: [
    {
      title: "Reliance on Arrow-Arrow State",
      weakness:
        "Her most distinctive Normal Attack is available in Arrow-Arrow state. The announced full state restricts targeting to Normal Attacks, prevents Stagger and removes and nullifies enemy-inflicted status effects; those protections are not unconditional when the state is lost. Opponents that can remove enhanced states may deny her main way of sending defenders away. A Perfect Dodge grants only the short form for 6 seconds.",
      howToManage:
        "Track whether the state is active, avoid unnecessary Normal Attack trades against state-removal opponents, and try to keep a skill or a Perfect Dodge opportunity available to regain it. If the state is removed just after both skills have been used, rotate rather than forcing the matchup.",
    },
    {
      title: "Long Skill Cooldowns and Power Gauge Requirements",
      weakness:
        "At Skill Level 5, Skill 1 has a 42-second cooldown and Skill 2 has a 37-second cooldown. Skill 1 starts the battle on cooldown and receives a cooldown increase on respawn. SP Capture requires five Power Gauge units, built through continuous 30% reductions of enemy Treasure Gauges during ordinary capture progress; SP Capture itself does not build the gauge. A KO resets the gauge and her accumulated ATK increase.",
      howToManage:
        "Plan the next flag before using a movement skill, use ordinary capture opportunities to build Power Gauge, and avoid wasting both skills on an unimportant encounter. Use attacks inside Treasure Areas to help cycle Skill 2. Consider saving a charged SP Capture for a decisive contested or low-gauge flag.",
    },
    {
      title: "Ordinary Capture Limits and Damage Threats",
      weakness:
        "Only SP Capture has the announced ability to ignore enemies while capturing. Ordinary captures depend on clearing the target area, making positioning and the changed Normal Attack important. Below 50% HP, Gunko loses her HP-gated 50% damage reduction and percentage-damage recovery; below 30% HP she also loses the maximum Boost capture-speed bonus. Her 1-HP survival can fail against survival-bypassing effects or further damage, and Normal Attacks can still target her in Arrow-Arrow state.",
      howToManage:
        "Assess enemy positions and damage before committing to a capture. Avoid opponents with effective damage-reduction-ignoring attacks, especially when HP is low or Arrow-Arrow state is unavailable. Do not rely on being impossible to KO or on interruption resistance as protection against every possible effect.",
    },
  ],

  normalAttacks: [
    {
      label: "Normal Attack Combo",
      video: "/character-guides/holy-knight-st-gunko/normal-global-trim.mp4",
      tips: [
        "The official trailer excerpt shows part of an attack; the full combo is unconfirmed.",
        "The ordinary, unheld combo's full sequence, hitboxes, damage and timing have not been confirmed in live gameplay.",
        "Normal Attacks can still target Gunko during Arrow-Arrow state, so be mindful of opponents who specialize in Normal Attacks or remove enhanced states.",
      ],
    },
    {
      label: "Hold Normal Attack: Send Enemies to Respawn",
      form: "Arrow-Arrow state",
      tips: [
        "Hold Normal Attack during the first hit of the combo to change the second hit into an attack that sends enemies in mid-range to their Respawn Area.",
        "Use the changed attack to remove defenders without needing to KO them, then move into capture range and take the exposed Treasure.",
        "Inside a Treasure Area, Gunko's Stagger, Down and Knockback resistance may make it easier to commit to this attack. This resistance is not a guarantee that the attack will land or cannot be interrupted by any effect.",
        "The official showcase demonstrates the displacement; exact range, hitbox, recovery frames, interactions with enemy protection and availability during Arrow-Arrow (Short) remain unconfirmed.",
      ],
    },
  ],

  skillGroups: [
    {
      skills: [
        {
          slot: 1,
          label: "Skill 1",
          name: "Common Rabble...",
          cooldown: 42,
          video: "/character-guides/holy-knight-st-gunko/skill-1.mp4",
          quickTips: [
            "Rotate to the furthest enemy Treasure Area when one exists.",
            "Use the arrival attack to create a capture opening, recover HP and enter Arrow-Arrow state.",
            "Plan around its starting cooldown, long base cooldown and automatic destination.",
          ],
          details: [
            "Recovers HP and grants Arrow-Arrow state. The recovery amount and duration of the state granted by Skill 1 were not specified in the announcement.",
            "If the enemy controls a Treasure Area, moves Gunko to the furthest enemy Treasure Area and performs a mid-range area attack with a chance to inflict Tremor.",
            "If the enemy controls no Treasure Area, performs the announced mid-range area attack with a chance to inflict Tremor without the stated Treasure Area relocation.",
            "Nullifies Stagger for a set period and starts the battle with a cooldown for an unspecified period.",
            "The official development gameplay clip shows a move from the vicinity of C Treasure to E Treasure, an arrival attack and a subsequent ordinary capture. It does not establish the final movement timing or damage values.",
          ],
        },
        {
          slot: 2,
          label: "Skill 2",
          name: "Let's Move...",
          cooldown: 37,
          video: "/character-guides/holy-knight-st-gunko/skill-2.mp4",
          quickTips: [
            "Hold to move quickly toward a nearby Treasure Area while attacking.",
            "The official showcase states that contact attacks during movement Down the enemy.",
            "Use the temporary invincibility and mobility to reposition, but do not assume an exact invincibility duration.",
          ],
          details: [
            "Deals a close-range attack while the skill button is held; Gunko can move during the hold.",
            "Grants Arrow-Arrow state after a certain period of time or when the skill button is released.",
            "Grants temporary invincibility after use. The exact start and end of that protection, maximum hold duration, travel distance, skill power and state duration are not confirmed.",
            "The development gameplay clip shows sustained travel on a wing-like arrow construct, approaching the occupied B Treasure and attacking during movement before returning to the ground.",
          ],
        },
      ],
    },
  ],

  traits: [
    {
      title: "Power Gauge and SP Capture Activation",
      description:
        "The Power Gauge holds up to five units and resets on KO. At maximum, the Capture button becomes SP Capture and reverts when the gauge is no longer full. Pressing SP Capture moves Gunko to a set distance from the center of the nearest Treasure Area, destroys nearby enemy-created objects with HP and nullifies the related enemy traits in that area, then begins SP Capture. It can capture from a certain distance outside the Treasure Area unless there is a large elevation difference, does not require standing at the center, and ignores enemies while capturing. This enemy-ignoring effect is specifically announced for SP Capture, not ordinary capture.",
    },
    {
      title: "SP Capture Cost and State Effects",
      description:
        "Starting SP Capture consumes five Power Gauge units, grants Arrow-Arrow state for 13 seconds, increases SPD by 30% for 20 seconds (cannot stack), and transforms the furthest enemy Treasure Area into an Arrow-Arrow Treasure Area for 10 seconds, limited to one transformed area.",
    },
    {
      title: "Arrow-Arrow Treasure Area",
      description:
        "The transformed area can unleash an area attack dealing 10% of the enemy's maximum HP per hit, for up to ten consecutive hits, and reduces enemy DEF by 20% for 10 seconds (cannot stack). If no enemies are present and its Treasure Gauge is at least 30%, the area reduces that gauge at 100% of Gunko's reduction amount, without inheriting her other trait effects. Gauge-reduction-related traits and effects do not activate; gauge reduction from capturing Treasure does not stack. The transformation disappears when Gunko or an ally captures Treasure, when the duration expires, or when Gunko is KO'd. The exact reduction rate and interactions with other capture effects remain untested.",
    },
    {
      title: "SP Capture Protection and Attacks",
      description:
        "While using SP Capture, removes and nullifies enemy-inflicted status effects and parameter reductions. Resists pulls, Stagger, Down and Knockback (including stage effects), reduces damage received by 30% and unleashes an area attack (80 Power) that pulls enemies toward the Treasure Area's center. Hitting an enemy with SP Capture restores 5% HP.",
    },
    {
      title: "Instant Capture and Completion Attack",
      description:
        "When the target Treasure Gauge reaches 30% or less during SP Capture, ignores Treasure Area transformation effects and immediately captures the Treasure. Completing SP Capture unleashes an area attack (160 Power) and increases the amount of Treasure Gauge upon capture. The amount of this increase was not specified.",
    },
    {
      title: "Arrow-Arrow State",
      description:
        "In the full Arrow-Arrow state, Gunko can only be targeted by Normal Attacks, cannot be Staggered, removes status effects and nullifies status effects inflicted by enemies. Holding Normal Attack during the first hit changes the second into an attack that moves mid-range enemies to the Respawn Area. Skill 1, Skill 2 and SP Capture grant Arrow-Arrow state under their announced conditions. Being untargetable by non-Normal Attacks does not by itself establish immunity to every area attack or incidental hit; exact targeting and hit interactions remain untested.",
    },
    {
      title: "Perfect Dodge, Gauge Gain and Survival",
      description:
        "A Perfect Dodge triggers a mid-range area attack (200 Power), restores 30% HP and grants Arrow-Arrow (Short) for 6 seconds. For every continuous 30% reduction of an enemy Treasure Gauge while in an enemy Treasure Area, excluding SP Capture, gains one Power Gauge unit and increases ATK by 10%, up to 30% (resets on KO). Dodge cooldown reduction speed is increased by 100%. Gunko survives otherwise fatal damage at 1 HP unless already at exactly 1 HP. On respawn, Skill 1 cooldown increases by 50% and SPD increases by 30% for 10 seconds (cannot stack).",
    },
    {
      title: "Treasure Area and HP-Dependent Durability",
      description:
        "Inside a Treasure Area, reduces damage received by 30% and resists Stagger, Down and Knockback. At 50% HP or above, reduces damage received by 50% and recovers 70% of enemy percentage damage received. Incoming enemy damage uses Gunko's ATK instead of DEF, making this mechanic immune to effects that disregard DEF. She nullifies enemy-inflicted immobilizing status effects even outside Arrow-Arrow state; this is not the same as immunity to all statuses. The actual damage formula, benefit of ATK investment for durability and damage-reduction stacking remain untested.",
    },
    {
      title: "Trait 1 — Cooldowns, Captains and Navy",
      description:
        "Attacking an enemy inside a Treasure Area reduces Skill 2 cooldown by 5%. When attacked by a Captain, removes the enemy's ATK increase and reduces their ATK by 30% for 10 seconds (cannot stack). When attacked by a Navy character, removes their ATK increase and recovers 7% HP. The recovery does not establish immunity to all damage or KOs from Navy characters.",
    },
    {
      title: "Trait 2 — Defensive Shields, Solo Boost and Element Change",
      description:
        "When attacked by an enemy who has obtained a Defensive Shield, removes their DEF increase and reduces DEF by 30% for 10 seconds (cannot stack). The condition still applies after their shield is destroyed; Power Gauge ownership alone is not the trigger. When attacked by an enemy with Solo Boost active, recovers 5% HP. When hit by a skill from an enemy who can change Elements, reduces Gunko's Skill 1 cooldown by 7% and increases the enemy's skill cooldowns by 7%.",
    },
    {
      title: "Maximum Boost Trait and Team Boost",
      description:
        "At 30% HP or above, capture speed increases by 50% with the maximum Boost Trait. EX Recovery Boost greatly increases the team's HP recovery when Team Boost activates.",
    },
  ],

  howToPlay: [
    {
      title: "Rotate Toward Openings and Build Power Gauge",
      objective:
        "Take enemy Treasures efficiently rather than spending time fighting for KOs.",
      action:
        "Use Skill 1 to reach a distant enemy Treasure and Skill 2 to rotate between nearby flags. Approach a defended area with Arrow-Arrow state available and use the changed Normal Attack to send its defender away. Capture the exposed flag with an ordinary capture to build Power Gauge and ATK through gauge reduction. Monitor the enemy's position, your HP, your state duration and both skill cooldowns before committing to the next flag.",
    },
    {
      title: "Use SP Capture to Set Up Late-Game Swings",
      objective:
        "Secure the Treasures that will determine the final score, especially in a match with Gunko on both teams.",
      action:
        "When the flags are changing hands rapidly, consider saving an available SP Capture for the final seconds of the match. A successful late capture gives the opposing Runner less time to take it back. If the map and gauge conditions allow, a first capture may set up a second low-gauge flag through remote pressure; rotating immediately and using a ready SP Capture on a target already at 30% or less may secure another Treasure. Starting SP Capture consumes all five units, and remote drain cannot be assumed to recharge them, so plan which capture uses the charged gauge. Two final captures are a situational opportunity, not a guaranteed outcome. Check the enemy's placement, capture timing and your escape route.",
    },
    {
      title: "Secure One Flag and Protect the Winning Count",
      objective:
        "Keep the required three Treasures when another risky rotation is unnecessary.",
      action:
        "After capturing a key flag, consider staying close enough to repel a Runner with the changed Normal Attack or a skill. Sending an opponent back to their Respawn Area may buy more time than a prolonged fight. When both teams have Gunko, keep track of the enemy Runner's possible destinations and the remaining gauges; adapt between defending the decisive flag and taking a late opening. Ordinary captures cannot ignore a present defender, so choose the finish based on actual enemy positions and remaining time.",
    },
  ],

  // Matchups reflect the user's agreed pre-release predictions, not tested results.
  counters: [
    {
      characterId: "the-wings-zoro-sanji",
      difficulty: 4,
      whyDifficult: [
        "Zoro & Sanji are the strongest predicted damage threat among these matchups: their Blue element is favorable against Red Gunko, and their boosted damage may be high enough to overcome her substantial damage reduction.",
        "Their usual offensive setup is not expected to be shut down by Gunko's Captain or Navy ATK-increase removal. High-damage skills and Normal Attacks may deal meaningful damage when their ATK is built up; a single large hit could be dangerous, though actual damage and KO thresholds have not been tested.",
        "Aflame may be dangerous outside Arrow-Arrow state and SP Capture. It should not be assumed to affect her while enemy-inflicted status effects are nullified.",
      ],
      howToRespond: [
        "Avoid trading boosted damage head-on. Preserve HP and use mobility to threaten a different flag, or use the changed Normal Attack inside a Treasure Area to remove them before they can finish their attack.",
        "Arrow-Arrow restricts their ability to target Gunko with skills, but do not assume it blocks incidental area damage. Their evolved skill's reach may still be relevant, particularly if another target is nearby.",
      ],
    },
    {
      characterId: "awakened-form-rob-lucci",
      difficulty: 3,
      whyDifficult: [
        "Awakened Lucci can remove enhanced states from opponents with increased parameters when his relevant attack condition is met. Gunko gains ATK through ordinary capture progress and SPD on respawn or SP Capture, so he may have frequent opportunities to remove Arrow-Arrow state. The initial spawn and periods with no parameter increase are different cases.",
        "Claw Mark is not an immobilizing status effect. If Arrow-Arrow state and other status-immunity conditions are absent, it may interfere with Gunko's held Normal Attack and held Skill 2. The exact state-removal and Claw Mark interactions require live testing.",
        "Lucci is also a mobile Runner with enemy-ignoring capture, so he could contest the flag count effectively even if KOing Gunko is difficult.",
      ],
      howToRespond: [
        "Avoid unnecessary Normal Attack exchanges while your parameters are increased. Save a skill or Perfect Dodge opportunity to restore the state if it is removed, and use map rotation rather than expecting to win a prolonged fight.",
      ],
    },
    {
      characterId: "film-z-zephyr",
      difficulty: 3,
      whyDifficult: [
        "Zephyr can remove enhanced states and can increase skill cooldowns against Devil Fruit users under his relevant trait conditions. This may make Arrow-Arrow state less reliable and reduce Gunko's access to movement skills.",
        "These effects could be effective at protecting one flag even if Zephyr does not consistently KO her. The exact interaction with Gunko's state and skill timings remains untested.",
      ],
      howToRespond: [
        "Do not spend both skills trying to force one defended flag. Exploit Gunko's greater predicted map mobility by rotating to a different Treasure when Zephyr is holding his position.",
      ],
    },
    {
      characterId: "father-and-daughter-kuma-bonny",
      difficulty: 3,
      whyDifficult: [
        "Kuma & Bonney have attacks that are expected to deal increased damage against Celestial Dragons and Runners, and a damage-reduction-ignoring skill may threaten Gunko even at high HP.",
        "Gunko's Captain-related ATK removal and debuff may help when its condition applies, but should not be assumed to neutralize their damage multipliers or fully protect her against a large skill hit. Exact damage and trigger timing are untested.",
      ],
      howToRespond: [
        "Respect their burst window, save Dodge or a movement skill for their dangerous attack, and try to force a capture elsewhere instead of relying entirely on damage reduction.",
      ],
    },
    {
      characterId: "the-four-emperors-monkey-d-luffy",
      difficulty: 2,
      whyDifficult: [
        "The Four Emperors Monkey D. Luffy can threaten Gunko with powerful damage-reduction-ignoring attacks. A large single hit is a potential risk even with her defensive traits.",
        "Gunko's reactive Captain ATK-increase removal and ATK debuff can limit Luffy's offense when the tag and trigger conditions apply. This reduces the predicted difficulty, but the first-hit and damage interactions are not verified.",
      ],
      howToRespond: [
        "Avoid the strongest skill hit, especially when HP is low. Take advantage of the reactive debuff when it occurs, then return to treasure pressure rather than committing to a KO attempt.",
      ],
    },
    {
      // PROVISIONAL mapping: the user's "Kaku/Zoro" refers to the Kaku/Zoro
      // collaboration candidate. This existing green BF catalog ID and portrait
      // resolve on main; confirm the intended character version before publication.
      characterId: "unexpected-collaboration-kaku",
      difficulty: 2,
      whyDifficult: [
        "The anticipated threat is a skill that may deal especially effective damage to characters whose incoming damage is based on ATK instead of DEF. If that interaction applies to Gunko, a successful hit could deal substantial damage.",
        "The concern is concentrated in that skill rather than continuous pressure; the exact matchup interaction and damage have not been tested.",
      ],
      howToRespond: [
        "Keep Dodge or a movement skill available for the threatening skill. If it misses or is on cooldown, look for an opportunity to capture or disengage. Confirm this matchup's character version and mechanics after release.",
      ],
    },
  ],

  strongAgainst: [
    {
      characterId: "the-five-elders-st-topman-warcury",
      advantage: 5,
      whyYouWin: [
        "Warcury's usual defensive value comes from his shield, DEF-based damage and ability to protect Treasure Areas. Gunko's changed Normal Attack may send him back to the Respawn Area without needing to KO him or break through all his durability first, undermining his ability to defend a flag.",
        "When attacked by Warcury, Gunko's Defensive Shield-related trait can remove his DEF increase and apply a 30% DEF debuff, including after his shield is destroyed. With her own defensive traits, this may make it very difficult for him to stop her from capturing.",
      ],
      watchOut: [
        "Warcury can deal damage-reduction-ignoring skill damage and has conditional survival-bypass effects; his shield interaction with the relocation attack and actual damage still require testing. Do not treat him as unable to KO Gunko.",
      ],
    },
    {
      characterId: "the-five-elders-st-ethanbaron-v-nusjuro",
      advantage: 5,
      whyYouWin: [
        "Nusjuro's Defensive Shield activates Gunko's reactive DEF-increase removal and DEF debuff when he attacks her, which may weaken his DEF-based skill and changed Normal Attack damage. Gunko's immobilizing-status immunity can also limit his usual control options.",
        "The changed Normal Attack may remove Nusjuro from a Treasure Area without needing to KO him through his Power Gauge-based survival, creating a capture opportunity against a defender who would otherwise be difficult to remove.",
      ],
      watchOut: [
        "Nusjuro has strong mobility and an invincible skill. His survival and shield interactions, and whether he can evade the relocation attack or contest a different flag, still matter. This is a predicted favorable capture matchup, not a guaranteed KO or win.",
      ],
    },
    {
      characterId: "future-where-i-m-the-most-free-jewelry-bonney",
      advantage: 4,
      whyYouWin: [
        "Gunko's reactive ATK-increase removal and ATK reduction may limit Bonney's ordinary damage if the Captain tag condition applies. Gunko also recovers 5% HP when attacked by an enemy with Solo Boost active, which may help in sustained exchanges.",
        "Bonney's skill animations may provide opportunities to dodge or look for the changed Normal Attack. Skill 2 has a lengthy animation, so repositioning or attempting the relocation attack when a safe window appears may create a capture opportunity without a KO.",
      ],
      watchOut: [
        "Bonney's Skill 2 final hit during Solo Boost can guarantee a KO if it lands, and her Celestial Dragon-related buff removal may threaten Arrow-Arrow state. Do not assume that changing Normal Attack can interrupt her invincible skill or that she cannot KO Gunko with other attacks.",
        "The exact Captain tag interaction, enhanced-state removal and guaranteed-KO interaction need live-game confirmation. Avoid the dangerous final hit and prioritize capturing over extended fights.",
      ],
    },
  ],
};
