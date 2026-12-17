// Home groups and sub-groups ("tags") of the big categories. Nothing moves on disk: image folders and file paths stay the same.
//
// GROUPS: the three sections of the home page, in order. Each lists its categories (folder slugs) in display order.
// SUBGROUPS: inside a category page, the icons are split by what they are (chips above the grid). The card text of the
// category is generated from these labels, so it always matches the content.
// A new icon that is not listed here is shown under "Other" and the build prints a warning: add it to its sub-group.

const GROUPS = [
  { id: 'everyday', cats: ['keys', 'documents', 'clothing', 'food', 'drink', 'tobacco', 'medical'] },
  { id: 'jobs', cats: ['tools', 'electronics', 'packaging', 'fishing', 'mining'] },
  { id: 'crime', cats: ['drugs', 'valuables', 'restraints', 'ammo-forensics'] },
];

// category -> [[sub-group id, [item names]], ...]
const SUBGROUPS = {
  clothing: [
    ['wear', ['bandana', 'balaclava', 'gloves', 'sunglasses', 'backpack']],
    ['protection', ['hard_hat', 'safety_vest', 'armor_vest', 'gas_mask', 'welding_mask', 'safety_goggles', 'earmuffs']],
    ['sport', ['diving_gear', 'parachute', 'harness']],
  ],
  tools: [
    ['hand', ['nails_box', 'sledgehammer', 'utility_knife', 'hammer', 'pliers', 'screwdriver_set', 'wrench', 'saw', 'wire_cutters', 'axe', 'toolbox', 'tools_crate', 'socket_set', 'frying_pan']],
    ['power', ['multimeter', 'soldering_iron', 'chainsaw', 'power_drill', 'angle_grinder', 'cutting_torch']],
    ['vehicle', ['sandpaper', 'gas_bottle', 'wheel_clamp', 'tow_strap', 'body_repair_kit', 'spray_gun', 'brake_fluid', 'coolant', 'tuning_chip', 'diagnostic_scanner', 'lug_wrench', 'steering_wheel', 'exhaust_pipe', 'air_filter', 'piston', 'alternator', 'radiator', 'license_plate', 'window_tint', 'neon_kit', 'headlight_bulb', 'transmission', 'advancedrepairkit', 'suspension_kit', 'wheel_rim', 'engine_block', 'turbocharger', 'tirerepairkit', 'repairkit', 'brake_pads', 'car_battery', 'spare_tire', 'tire', 'spark_plug', 'nitrous_bottle', 'jerry_can', 'brake_disc', 'car_jack', 'engine_oil', 'jumper_cables', 'oil_filter']],
    ['breakin', ['glass_cutter', 'slim_jim', 'lockpick_set', 'crowbar', 'bolt_cutters', 'breaching_charge', 'padlock', 'chain']],
    ['site', ['light_bulb', 'batteries', 'electrical_wire', 'spray_bottle', 'sponge', 'mop', 'bucket', 'ladder', 'duct_tape', 'paint_bucket', 'paint_roller', 'spray_can', 'traffic_cone', 'hose', 'tape_measure']],
    ['outdoor', ['headlamp', 'flare', 'hoe', 'garden_shears', 'seed_packet', 'rake', 'pitchfork', 'watering_can', 'fire_extinguisher', 'flashlight', 'lantern', 'tent', 'sleeping_bag', 'umbrella', 'compass', 'cleaningkit', 'rope_coil', 'canteen', 'camping_stove', 'firework_rocket', 'dumbbell', 'skateboard', 'soccer_ball', 'golf_club', 'golf_ball']],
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
