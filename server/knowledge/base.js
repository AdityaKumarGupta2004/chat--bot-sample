// Knowledge base for electrical equipment troubleshooting
const knowledgeBase = [
  {
    keywords: ['hello', 'hi', 'hey', 'greet'],
    response: 'Hello! Welcome to electrical equipment support. How can I help you today? I can assist with issues related to air conditioners, washing machines, refrigerators, fans, water heaters, and more.',
  },
  {
    keywords: ['ac', 'air conditioner', 'cooling', 'cold'],
    response: 'AC troubleshooting: First, check if the unit is powered on and the thermostat is set correctly. If it\'s not cooling, ensure filters are clean and there\'s no blockage around the unit. If the problem persists, check the refrigerant level or contact a technician for professional service.',
  },
  {
    keywords: ['ac not cooling', 'ac not working', 'ac broken'],
    response: 'Air conditioner not cooling? Try these steps: One, clean or replace the air filter. Two, check the thermostat setting and lower the temperature. Three, ensure outdoor unit is not blocked. Four, check for ice buildup on the coils. If none work, the refrigerant may be low—contact a technician.',
  },
  {
    keywords: ['ac water leaking', 'ac drain', 'water dripping'],
    response: 'Water leaking from AC unit? This usually means the drain pipe is clogged. Solution: First, locate the drain pan. Second, use a wet vacuum to clear the drain line. Third, flush the line with vinegar and water. Fourth, clean the drain regularly to prevent buildup.',
  },
  {
    keywords: ['ac noise', 'ac loud', 'ac grinding'],
    response: 'AC making noise? Common causes are loose components, debris in the unit, or compressor issues. Steps: Check for loose screws and tighten them. Remove any visible debris or leaves. If noise continues, the compressor may need servicing. Do not ignore grinding sounds—contact a technician immediately.',
  },
  {
    keywords: ['washing machine', 'washer', 'laundry'],
    response: 'Washing machine troubleshooting: What\'s the specific issue? I can help with water leaks, not spinning, not draining, strange noises, or not starting. Tell me more about the problem you\'re facing.',
  },
  {
    keywords: ['washing machine not draining', 'washer won\'t drain'],
    response: 'Washing machine not draining? First, check the drain hose for kinks or blockages. Second, clean the drain filter—it\'s usually located at the bottom front of the machine. Third, verify the drain pump is working by listening for a humming sound. If the filter is full of lint or coins, remove them.',
  },
  {
    keywords: ['washing machine not spinning', 'washer not spinning'],
    response: 'Washing machine not spinning? This could mean the drum is stuck or the motor is faulty. Steps: First, manually try to turn the drum by hand. Second, check if something is jamming the drum—remove any foreign objects. Third, check the lid switch; if closed improperly, the spin cycle won\'t activate. If unresponsive, the motor may need replacement.',
  },
  {
    keywords: ['washing machine leaking', 'washer leaking water'],
    response: 'Washing machine leaking? Check these: First, inspect the inlet hoses for cracks or loose connections—tighten if needed. Second, examine the door seal for damage or cracks. Third, check the drain hose connection. Fourth, verify the machine is level—use a spirit level and adjust feet if tilted. Water should not leak during operation.',
  },
  {
    keywords: ['washing machine noise', 'washer loud', 'washer grinding'],
    response: 'Washing machine making noise? Grinding sounds often mean foreign objects like coins or wires are in the drum. Steps: Stop the machine immediately. Check inside the drum—look under the drum seal if visible. Remove any objects. If noise persists, the drum bearing or pulley may be worn and needs professional service.',
  },
  {
    keywords: ['refrigerator', 'fridge', 'cooling'],
    response: 'Refrigerator troubleshooting: What\'s not working? I can help with not cooling, ice buildup, water leaking, loud noise, or frost issues. Describe the problem and I\'ll guide you.',
  },
  {
    keywords: ['refrigerator not cooling', 'fridge not cold'],
    response: 'Refrigerator not cooling properly? Check these steps: First, ensure the thermostat is set to the correct temperature—usually between 35 to 38 degrees Fahrenheit. Second, clean the condenser coils at the back of the fridge; dust buildup reduces cooling. Third, verify the door seals tightly. Fourth, check if the compressor is running—you should hear it cycling on and off.',
  },
  {
    keywords: ['refrigerator ice buildup', 'fridge frost', 'ice formation'],
    response: 'Ice buildup in refrigerator? This happens when humidity is high or the defrost cycle isn\'t working. Solutions: First, defrost the fridge by turning it off for a few hours. Second, ensure the defroster drain isn\'t clogged—pour warm water down it. Third, check if door seals are tight to prevent warm air entering. Fourth, keep humidity lower by not storing wet items.',
  },
  {
    keywords: ['refrigerator water leaking', 'fridge leaking'],
    response: 'Refrigerator leaking water? The culprit is usually a clogged drain line. Fix it: First, locate the drain hole—usually at the back of the fridge. Second, check if it\'s blocked by ice or debris and clear it. Third, flush the drain line with warm water. Fourth, ensure the drain pan at the bottom isn\'t overflowing. Fifth, check if the water inlet valve is leaking.',
  },
  {
    keywords: ['refrigerator noise', 'fridge loud', 'fridge humming'],
    response: 'Refrigerator making noise? Normal refrigerators hum and cycle, but excessive noise suggests a problem. Check: First, ensure the fridge is level and not tilted. Second, check if ice is forming in the vents. Third, listen for the compressor—it should cycle on and off smoothly. Fourth, verify nothing is vibrating against the fridge. If loud compressor noise, the compressor may need service.',
  },
  {
    keywords: ['fan', 'ceiling fan', 'oscillating fan'],
    response: 'Fan troubleshooting: Is your fan not working, making noise, not oscillating, or has speed issues? Tell me the specific problem and I\'ll help you fix it.',
  },
  {
    keywords: ['fan not working', 'fan won\'t turn on'],
    response: 'Fan not turning on? First, check if it\'s plugged in and the outlet has power—try another device in the same outlet. Second, if plugged in but not working, check the power cord for damage. Third, try switching the speed setting or direction. Fourth, the motor capacitor might be faulty. If nothing works, the motor needs replacement.',
  },
  {
    keywords: ['fan noise', 'fan wobbling', 'fan vibrating'],
    response: 'Fan making noise or wobbling? This is usually caused by loose blades or bearings. Steps: First, turn off and unplug the fan. Second, check if blade bolts are tight and tighten if needed. Third, inspect blades for damage or warping. Fourth, check if the stand is stable and adjustable feet are locked. If wobbling persists, internal bearings may be worn.',
  },
  {
    keywords: ['water heater', 'geyser', 'hot water'],
    response: 'Water heater troubleshooting: Is there no hot water, low temperature, leaking, or strange noise? Tell me the issue and I can guide you through the fix.',
  },
  {
    keywords: ['water heater no hot water', 'geyser not heating'],
    response: 'Water heater not producing hot water? Check these: First, ensure the heater is powered on—look for the indicator light. Second, set the temperature dial to a higher setting. Third, check if the thermostat is working by feeling the tank—it should be warm. Fourth, examine the heating element—it may be burned out and need replacement.',
  },
  {
    keywords: ['water heater leaking', 'geyser leaking'],
    response: 'Water heater leaking water? First, check if the leak is from the cold inlet or hot outlet—trace the water. Second, tighten any loose connection fittings using a wrench. Third, check the relief valve—it may need replacement if constantly dripping. Fourth, inspect the tank—small leaks from tank walls mean the tank is corroded and needs replacement.',
  },
  {
    keywords: ['microwave', 'microwave oven'],
    response: 'Microwave troubleshooting: Is it not heating, making noise, not turning on, or sparking inside? Tell me the specific issue and I\'ll help you diagnose it.',
  },
  {
    keywords: ['microwave not heating', 'microwave not working'],
    response: 'Microwave not heating? Check these: First, ensure the door closes properly—safety interlock prevents heating if door is open. Second, test with another outlet to rule out power issues. Third, check the magnetron—it converts electricity to microwave radiation and may be worn out. Fourth, verify the high-voltage capacitor is functioning. If it won\'t heat, the magnetron likely needs replacement.',
  },
  {
    keywords: ['microwave sparking', 'microwave arcing'],
    response: 'Microwave sparking inside? This is dangerous. Stop using immediately. Causes: Food with metal foil or utensils left inside, damaged waveguide cover, or a failing magnetron. Solutions: First, remove anything metal from the microwave. Second, check the waveguide cover inside—it should not have holes. If damaged, it needs replacement. Third, avoid using if sparking continues.',
  },
  {
    keywords: ['oven', 'electric oven', 'oven not heating'],
    response: 'Electric oven troubleshooting: Is it not heating, heating unevenly, or not turning on? First, check if it\'s plugged in and the outlet works. Second, verify the temperature dial is set correctly. Third, check if the heating element glows red when powered on. Fourth, if unresponsive, the heating element or thermostat may be faulty and needs replacement.',
  },
  {
    keywords: ['dishwasher', 'dishes not clean'],
    response: 'Dishwasher troubleshooting: Is it not cleaning, not draining, not starting, or leaking? Tell me the specific problem. First, check if detergent dispenser is opening. Second, ensure spray arms can rotate freely. Third, verify the drain hose isn\'t clogged. Fourth, check if the filter needs cleaning.',
  },
  {
    keywords: ['dishwasher not draining', 'dishwasher water stuck'],
    response: 'Dishwasher not draining? First, check the drain hose for kinks or blockages—straighten or clear as needed. Second, clean the drain filter at the bottom of the tub. Third, verify the drain valve is opening—listen for a click when the cycle ends. Fourth, ensure the garbage disposal is clear if connected. If water remains, the drain pump may be faulty.',
  },
  {
    keywords: ['dishwasher leaking', 'dishwasher water leaking'],
    response: 'Dishwasher leaking? Check these areas: First, inspect door seals for damage or debris—clean the rubber gasket. Second, examine the tub for cracks, especially at corners. Third, check the inlet hose and outlet hose connections—tighten if loose. Fourth, verify the machine is level. Fifth, ensure the soap dispenser door closes properly.',
  },
  {
    keywords: ['tv', 'television', 'monitor', 'screen'],
    response: 'Television or monitor troubleshooting: Is the screen black, no power, picture issues, or sound problems? Tell me what\'s happening and I can help.',
  },
  {
    keywords: ['tv no power', 'tv won\'t turn on', 'monitor not working'],
    response: 'TV or monitor won\'t turn on? First, check if it\'s plugged in and the outlet has power—try another device. Second, verify the power cable isn\'t damaged. Third, press the power button on the device itself, not just the remote. Fourth, check if the remote needs new batteries. Fifth, if still no power, the power supply may be faulty.',
  },
  {
    keywords: ['tv no picture', 'black screen', 'monitor no display'],
    response: 'TV or monitor showing black screen? First, check if the device is actually on—look for the power indicator light. Second, verify the input source is correct—use the remote or buttons to switch inputs. Third, check if the cable is connected properly—reseat the cable. Fourth, adjust brightness and contrast controls. Fifth, if connected to a PC, check if the monitor is detected.',
  },
  {
    keywords: ['vacuum', 'vacuum cleaner', 'suction'],
    response: 'Vacuum cleaner troubleshooting: Is it losing suction, not turning on, making noise, or not picking up? Tell me the issue.',
  },
  {
    keywords: ['vacuum no suction', 'vacuum weak suction'],
    response: 'Vacuum losing suction? First, check if the dust bag or container is full—empty it. Second, examine the air filter and clean or replace if clogged. Third, inspect the hose for blockages by shining a light through it. Fourth, check the brush roll—hair and debris wrapped around it reduce suction. Fifth, verify all connection points are sealed properly.',
  },
  {
    keywords: ['vacuum not working', 'vacuum won\'t start'],
    response: 'Vacuum won\'t turn on? First, plug it into a different outlet to test for power. Second, check the power cord for damage. Third, press the reset button if the motor overheated—wait 30 minutes and try again. Fourth, check if the bag compartment door is properly closed—safety switches prevent operation if open. If still not working, the motor may need service.',
  },
  {
    keywords: ['iron', 'clothes iron', 'pressing clothes'],
    response: 'Electric iron troubleshooting: Is it not heating, leaking water, sticking, or not steaming? Tell me the problem.',
  },
  {
    keywords: ['iron not heating', 'iron cold'],
    response: 'Iron not getting hot? First, check if it\'s plugged in and turned on—look for the indicator light. Second, allow it to heat up fully—usually takes 30 to 60 seconds. Third, verify the temperature dial is not set too low. Fourth, check if the thermostat is working—the light should turn on and off as it maintains temperature. If no heat, the heating element may be burned out.',
  },
  {
    keywords: ['iron leaking water', 'iron spitting water'],
    response: 'Iron leaking water? First, ensure you\'re using distilled water, not tap water with minerals. Second, check if the water tank is overfilled—fill only to the marked line. Third, verify the steam vents are clean—unclog with a toothpick if needed. Fourth, turn off steam function and let it cool. Fifth, if it continues leaking, the internal valve may be faulty.',
  },
  {
    keywords: ['power', 'electricity', 'circuit breaker', 'tripped'],
    response: 'Electrical power issues? Is the circuit breaker tripped, outlets not working, or flickering lights? Tell me more. First, locate your circuit breaker panel. Second, check if any switches are in the middle or off position. Third, flip the tripped breaker off and back on. Fourth, if it trips immediately, there\'s likely a short circuit—stop using that outlet and call an electrician.',
  },
  {
    keywords: ['outlet', 'socket', 'plug', 'not working'],
    response: 'Outlet not working? First, check if other outlets in the same room work—if not, it\'s a circuit breaker issue. Second, test the outlet with a lamp or phone charger. Third, verify nothing is blocking the outlet. Fourth, check if it\'s a GFCI outlet with a reset button—press reset. Fifth, if only one outlet is dead, the outlet itself may be faulty and needs replacement.',
  },
  {
    keywords: ['light', 'bulb', 'lamp', 'not lighting'],
    response: 'Light not working? First, check if the bulb is burned out—replace with a new one. Second, verify the switch is in the on position. Third, ensure the fixture is receiving power by testing another device in the same outlet. Fourth, check if the bulb is fully screwed in or seated in the socket. Fifth, if multiple lights are out, it\'s a circuit breaker issue.',
  },
  {
    keywords: ['burning smell', 'electrical smell', 'burning'],
    response: 'Electrical burning smell? Stop using immediately and investigate. First, check all plugged devices for overheating or damage. Second, unplug the suspected device. Third, examine outlets for scorch marks or melting. Fourth, check if wires are exposed or damaged. Fifth, if the smell comes from the wall, there\'s an internal electrical problem—call an electrician immediately. Do not ignore burning smells.',
  },
  {
    keywords: ['shock', 'electric shock', 'tingle', 'electric'],
    response: 'Feeling electric shock from a device? This is dangerous. First, unplug the device immediately. Second, do not use it again until checked. Third, the device has a grounding problem or insulation damage. Fourth, check if the power cord is damaged or wet. Fifth, have an electrician or professional service inspect it. Never ignore electric shock risks.',
  },
  {
    keywords: ['extension cord', 'power strip', 'surge protector'],
    response: 'Extension cord or power strip issues? First, ensure it\'s rated for the devices you\'re using—check the amperage label. Second, verify it\'s plugged directly into a wall outlet, not chained to another extension cord. Third, check for visible damage or exposed wires. Fourth, do not overload it with too many high-power devices. Fifth, replace if damaged—do not attempt to repair.',
  },
  {
    keywords: ['blender', 'mixer', 'grinder'],
    response: 'Blender or mixer troubleshooting: Is it not working, making noise, leaking, or overheating? Tell me the issue. First, ensure it\'s plugged in. Second, check if the lid is properly seated. Third, verify the motor is running. Fourth, check for obstructions in the blades.',
  },
  {
    keywords: ['blender not working', 'mixer won\'t start'],
    response: 'Blender or mixer won\'t start? First, plug it into a different outlet. Second, check the power cord for damage. Third, verify the lid and container are correctly assembled—many have safety switches. Fourth, press the reset button if overheated. Fifth, if still not working, the motor capacitor may be faulty and needs replacement.',
  },
  {
    keywords: ['coffee maker', 'kettle', 'boiler'],
    response: 'Coffee maker or electric kettle troubleshooting: Is it not heating, leaking, or making noise? First, check if it\'s plugged in. Second, fill with water to the correct level. Third, verify the heating element isn\'t clogged with mineral deposits.',
  },
  {
    keywords: ['coffee maker not heating', 'kettle not boiling'],
    response: 'Coffee maker or kettle not heating? First, descale it to remove mineral buildup—use a commercial descaling solution or equal parts vinegar and water. Second, check if the heating element is functioning. Third, verify the thermostat is working. Fourth, ensure water is at the correct level. If no heat, the heating element may be burned out.',
  },
  {
    keywords: ['safety', 'hazard', 'precaution', 'careful'],
    response: 'Electrical safety tips: One, never touch electrical equipment with wet hands. Two, unplug devices before cleaning or servicing. Three, keep water away from outlets and appliances. Four, use properly grounded outlets and avoid overloading. Five, replace damaged cords immediately. Six, call a professional for complex repairs. Seven, never ignore burning smells or electric shocks.',
  },
  {
    keywords: ['warranty', 'guarantee', 'repair', 'service'],
    response: 'About warranty and service: Most electrical appliances come with a warranty covering manufacturing defects. Check your product manual for warranty details. For repairs, contact the manufacturer or authorized service centers. Many complex repairs require professional technicians. If an appliance is old and frequently breaking, replacement might be more economical than repairs.',
  },
  {
    keywords: ['energy', 'electricity bill', 'high consumption', 'save'],
    response: 'Energy-saving tips: First, turn off devices when not in use. Second, use energy-efficient appliances with Energy Star certification. Third, maintain appliances regularly—a clean filter uses less power. Fourth, avoid leaving devices on standby. Fifth, use LED bulbs instead of incandescent. Sixth, unplug chargers when not charging. Seventh, check for leaks in refrigerator seals.',
  },
  {
    keywords: ['dryer', 'clothes dryer', 'tumble dryer'],
    response: 'Electric dryer troubleshooting: Is it not heating, taking long to dry, making noise, or not turning on? First, clean the lint filter before each use. Second, check the exhaust vent for blockages. Third, verify the dryer is plugged in and the circuit breaker is on. Fourth, ensure the door closes properly.',
  },
  {
    keywords: ['dryer not heating', 'dryer not drying'],
    response: 'Dryer not heating? First, clean the lint filter completely—clogged filters reduce heat. Second, check the exhaust vent is not blocked by lint or debris. Third, verify the heating element is working. Fourth, check the thermostat settings. Fifth, the thermal fuse may have blown if the dryer got too hot. If nothing works, the heating element needs replacement.',
  },
  {
    keywords: ['toaster', 'bread toaster', 'toast'],
    response: 'Toaster troubleshooting: Is it not heating, unevenly toasting, stuck, or not turning on? First, ensure it\'s plugged in and turned on. Second, check the dial setting—it controls heat level. Third, clean crumbs from inside using the crumb tray. Fourth, never insert metal objects inside.',
  },
  {
    keywords: ['toaster not toasting', 'toaster not working'],
    response: 'Toaster not heating? First, verify it\'s plugged in and the outlet has power. Second, check the dial is set to a medium position. Third, wait 30 seconds after inserting bread—it needs time to heat. Fourth, ensure bread isn\'t blocking the heating elements. Fifth, clean the crumb tray and try again. If still not working, the heating element may be faulty.',
  },
  {
    keywords: ['heater', 'room heater', 'electric heater', 'space heater'],
    response: 'Electric heater troubleshooting: Is it not heating, making noise, or not turning on? First, ensure it\'s plugged in and switched on. Second, check if the thermostat is set to activate heating. Third, verify it\'s not overheating and triggering the safety shutoff. Fourth, clean vents and ensure air can circulate.',
  },
  {
    keywords: ['heater not warming', 'heater not hot'],
    response: 'Room heater not producing heat? First, plug it into a different outlet to test for power. Second, adjust the thermostat higher or set the mode to heating. Third, ensure the safety shutoff hasn\'t triggered—wait a few minutes. Fourth, verify the heating element glows when powered on. Fifth, check for obstructions around air vents. If no heat, the heating element may need service.',
  },
  {
    keywords: ['air purifier', 'purifier', 'air quality'],
    response: 'Air purifier troubleshooting: Is it not working, not filtering, making noise, or having poor air flow? First, check if it\'s plugged in and switched on. Second, verify the filter is installed correctly. Third, check if the filter is clogged—most need replacement every 3 to 6 months. Fourth, ensure intake vents are not blocked.',
  },
  {
    keywords: ['air purifier not working', 'purifier not running'],
    response: 'Air purifier not turning on? First, ensure it\'s plugged into a working outlet. Second, press the power button firmly. Third, check if the filter light is indicating a blocked filter—replace the filter. Fourth, verify the power cord is not damaged. Fifth, reset the unit by unplugging for 30 seconds. If still not working, the motor may be faulty.',
  },
  {
    keywords: ['inverter', 'battery backup', 'power backup', 'ups'],
    response: 'Inverter or UPS troubleshooting: Is the battery not charging, backup not working, or lights blinking? First, verify the inverter is connected to mains power and the AC charger is running. Second, check battery terminal connections for corrosion—clean if needed. Third, ensure the load isn\'t exceeding the rated capacity. Fourth, check battery health.',
  },
  {
    keywords: ['inverter battery low', 'backup failed', 'ups not working'],
    response: 'Inverter or UPS backup failed? First, check if the battery is fully charged by connecting to mains power for several hours. Second, verify the load devices are within the rated capacity—reduce load if needed. Third, check battery terminals for loose connections or corrosion. Fourth, test the unit by simulating a power cut. If backup doesn\'t work, the battery or inverter circuit may be faulty.',
  },
  {
    keywords: ['stabilizer', 'voltage stabilizer', 'regulator'],
    response: 'Voltage stabilizer troubleshooting: Is the light blinking, no voltage regulation, or not turning on? First, ensure it\'s plugged in and the output switch is on. Second, check if input voltage is normal using a multimeter. Third, verify connected devices aren\'t overloaded—reduce if needed. Fourth, check for unusual sounds.',
  },
  {
    keywords: ['stabilizer blinking', 'stabilizer light'],
    response: 'Stabilizer light blinking? This indicates input voltage is unstable or out of range. Solutions: First, check if mains voltage is normal—it should be between 160V and 240V. Second, verify the stabilizer isn\'t overloaded. Third, ensure cables are properly connected. Fourth, if voltage is consistently unstable, call an electrician to check your mains supply. The stabilizer is working correctly by warning you.',
  },
  {
    keywords: ['humidifier', 'moisture', 'air humidity'],
    response: 'Humidifier troubleshooting: Is it not misting, leaking, making noise, or not working? First, ensure water tank is filled to the proper level. Second, verify the unit is switched on. Third, check if the mist nozzle is clogged—clean with distilled water. Fourth, ensure the base and tank are properly assembled.',
  },
  {
    keywords: ['humidifier not misting', 'humidifier not working'],
    response: 'Humidifier not producing mist? First, fill the water tank completely with distilled water—tap water causes mineral buildup. Second, ensure the unit is switched on and set to the correct mode. Third, clean the mist nozzle—use distilled water with a soft brush. Fourth, check if the ultrasonic membrane is clogged with mineral deposits. Fifth, descale using vinegar if needed.',
  },
];



const searchKnowledgeBase = (userMessage) => {
  const lowerMessage = userMessage.toLowerCase();
  
  // Exact or close match
  for (const item of knowledgeBase) {
    for (const keyword of item.keywords) {
      if (lowerMessage.includes(keyword)) {
        return item.response;
      }
    }
  }

  // No match found - generic response
  return 'I\'m not entirely sure about that. Could you provide more details or try rephrasing your question? Alternatively, contact our support team.';
};

module.exports = { searchKnowledgeBase, knowledgeBase };
