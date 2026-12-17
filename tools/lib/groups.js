// Home groups and sub-groups ("tags") of the big categories. Nothing moves on disk: sub-groups only sort the icons inside a category page.
//
// GROUPS: the three sections of the home page, in order. Each lists its categories (folder slugs) in display order.
// SUBGROUPS: inside a category page, the icons are split by what they are (chips above the grid). The card text of the
// category is generated from these labels, so it always matches the content.
// A new icon that is not listed here is shown under "Other" and the build prints a warning: add it to its sub-group.

const GROUPS = [
  { id: 'everyday', cats: ['keys', 'documents', 'clothing', 'food', 'drink', 'tobacco', 'medical', 'household', 'outdoor', 'sport'] },
  { id: 'jobs', cats: ['vehicle-parts', 'construction', 'garden', 'electronics', 'packaging', 'fishing', 'mining'] },
  { id: 'crime', cats: ['burglary', 'drugs', 'valuables', 'restraints', 'ammo-forensics'] },
];

// category -> [[sub-group id, [item names]], ...]
const SUBGROUPS = {
  clothing: [
    ['wear', ['bandana', 'balaclava', 'gloves', 'sunglasses', 'backpack']],
    ['protection', ['hard_hat', 'safety_vest', 'armor_vest', 'gas_mask', 'welding_mask', 'safety_goggles', 'earmuffs']],
    ['sport', ['diving_gear', 'parachute', 'harness']],
  ],
  'vehicle-parts': [
    ['engine', ['engine_block', 'piston', 'turbocharger', 'transmission', 'exhaust_pipe', 'spark_plug', 'air_filter', 'oil_filter', 'engine_oil', 'coolant', 'brake_fluid', 'nitrous_bottle', 'tuning_chip', 'radiator', 'alternator', 'car_battery']],
    ['wheels', ['tire', 'wheel_rim', 'spare_tire', 'brake_disc', 'brake_pads', 'suspension_kit', 'steering_wheel', 'lug_wrench', 'tirerepairkit']],
    ['body', ['body_repair_kit', 'spray_gun', 'headlight_bulb', 'neon_kit', 'window_tint', 'license_plate', 'wheel_clamp']],
    ['repair', ['advancedrepairkit', 'repairkit', 'diagnostic_scanner', 'car_jack', 'jumper_cables', 'tow_strap', 'jerry_can']],
  ],
  construction: [
    ['hand', ['hammer', 'sledgehammer', 'saw', 'pliers', 'wrench', 'screwdriver_set', 'socket_set', 'wire_cutters', 'utility_knife', 'toolbox', 'tools_crate', 'nails_box']],
    ['power', ['power_drill', 'angle_grinder', 'soldering_iron', 'multimeter', 'electrical_wire']],
    ['site', ['ladder', 'tape_measure', 'sandpaper', 'paint_bucket', 'paint_roller', 'spray_can', 'traffic_cone', 'gas_bottle']],
  ],
  electronics: [
    ['phones', ['phone', 'ifruit_phone', 'laptop', 'tablet_black', 'tablet_blue', 'tablet_green', 'tablet_pink', 'tablet_rugged', 'tablet_silver', 'tablet_yellow']],
    ['audio', ['radio', 'radio_scanner', 'megaphone', 'microphone', 'headphones']],
    ['hacking', ['hacking_device', 'hacking_device_antenna', 'hacking_usb', 'keycard', 'usb_stick', 'electronic_kit']],
    ['optics', ['camera', 'binoculars', 'night_vision_goggles', 'gps_device']],
  ],
  valuables: [
    ['cash', ['money', 'markedbills', 'cash_bag', 'fleeca_card', 'maze_bank_card', 'casino_chips']],
    ['gems', ['diamond', 'emerald', 'ruby', 'sapphire', 'goldbar']],
    ['jewelry', ['diamond_ring', 'gold_chain', 'pearl_necklace', 'crowex_watch', 'watch_silver', 'watch_box', 'watch_crate']],
  ],
  food: [
    ['meals', ['wigwam_burger', 'cluckinbell_fries', 'up_n_atom_fries', 'burger', 'burgershot_burger', 'burgershot_fries', 'cluckinbell_bucket', 'hot_dog', 'pizza_this_pizza', 'taco_bomb_taco', 'up_n_atom_burger', 'sandwich', 'toasted_sandwich']],
    ['snacks', ['donut', 'egochaser', 'energy_bar', 'meteorite_bar', 'phat_chips', 'ps_qs_candy']],
    ['fresh', ['apple', 'banana', 'orange', 'salad', 'raw_meat', 'steak', 'tomato', 'potato', 'carrot']],
    ['bakery', ['baguette', 'bread', 'cheese', 'egg_carton', 'apple_pie']],
  ],
  drink: [
    ['soft', ['water', 'raine_water', 'soda', 'ecola', 'sprunk', 'lemonade', 'junk_energy', 'burgershot_drink']],
    ['juice', ['grape_juice', 'orange_juice', 'milk', 'milkshake']],
    ['hot', ['coffee', 'bean_machine_coffee', 'tea']],
    ['alcohol', ['jakeys_lager', 'barracho_beer', 'am_beer', 'patriot_beer', 'benedict_beer', 'dusche_gold_beer', 'stronzo_beer', 'beer_bottle', 'logger_beer', 'pisswasser', 'bleuterd_champagne', 'cherenkov_vodka', 'richards_whiskey', 'whiskey_bottle', 'wine_bottle', 'spirits_crate', 'cocktail']],
  ],
  medical: [
    ['firstaid', ['bandage', 'bandaid_box', 'gauze', 'first_aid_kit', 'medikit', 'tourniquet', 'splint', 'ice_pack', 'arm_sling', 'suture_kit']],
    ['medicine', ['painkillers', 'pill_blister', 'pill_bottle', 'inhaler', 'eye_drops', 'epinephrine_pen', 'syringe', 'morphine']],
    ['equipment', ['blood_bag', 'defibrillator', 'stethoscope', 'stretcher', 'thermometer', 'surgical_mask', 'crutch', 'walking_cane', 'saline_bag', 'neck_brace', 'oxygen_tank', 'medical_scissors', 'ems_bag', 'wheelchair', 'arm_cast', 'scalpel', 'tweezers', 'medical_gloves']],
  ],
  documents: [
    ['identity', ['id_card', 'driver_license', 'passport', 'weapon_license', 'police_badge', 'wallet']],
    ['paper', ['binder', 'clipboard', 'notebook', 'sticky_note', 'map', 'shipping_manifest', 'lottery_ticket']],
  ],
  fishing: [
    ['gear', ['fishingrod', 'fishing_bait', 'fishing_lure', 'fishing_net', 'tackle_box']],
    ['catch', ['fish', 'crab', 'lobster']],
    ['hunting', ['hunting_knife', 'animal_pelt', 'deer_antlers', 'feathers']],
  ],
  mining: [
    ['ores', ['coal', 'copper_ore', 'iron_ore', 'diamond_raw', 'gold_nugget', 'stone']],
    ['bars', ['aluminum_bar', 'copper_bar', 'iron_bar', 'silver_bar', 'steel_bar', 'scrap_metal']],
    ['wood', ['wood_log', 'wood_plank']],
    ['materials', ['cloth', 'rubber', 'glass_pane']],
    ['tools', ['pickaxe', 'shovel', 'gold_pan']],
  ],
  packaging: [
    ['boxes', ['cardboard_box', 'action_figure_box', 'car_parts_box', 'clothes_box', 'electronics_box', 'toy_box_empty']],
    ['bags', ['briefcase', 'paper_bag', 'empty_baggies']],
    ['wrap', ['stretch_wrap_tape', 'tarp', 'plastic_sheet']],
  ],
  'ammo-forensics': [
    ['ammo', ['pistol_ammo', 'smg_ammo', 'shotgun_shell_12ga']],
    ['casings', ['bullet_casing', 'casing_9mm', 'casing_45acp', 'casing_50ae', 'casing_556', 'casing_762x39', 'casing_762x51', 'casing_50bmg']],
    ['evidence', ['evidence_bag_casing', 'evidence_bag_empty', 'police_tape']],
  ],
};

module.exports = { GROUPS, SUBGROUPS };
