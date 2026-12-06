export function createGame() {
  const game = {
    inventory: [],
    flags: {},
    log: [],
    lampLit: false,
    gullFed: false,
    selected: null,

    addItem(name, label) {
      if (this.has(name)) {
        this.say(`You already have the ${label}.`);
        return false;
      }
      this.inventory.push({ id: name, label });
      this.say(`You take the ${label}.`);
      return true;
    },

    removeItem(name) {
      const index = this.inventory.findIndex((item) => item.id === name);
      if (index === -1) return false;
      this.inventory.splice(index, 1);
      if (this.selected === name) this.selected = null;
      return true;
    },

    has(name) {
      return this.inventory.some((item) => item.id === name);
    },

    say(line) {
      this.log.push(line);
      return line;
    },

    feedGull() {
      if (this.gullFed) return this.say('The gull has already eaten.');
      if (!this.has('fish')) return this.say('The gull wants something to eat.');
      this.removeItem('fish');
      this.gullFed = true;
      this.flags.gullFed = true;
      this.say('The gull takes the fish and drops a key from its nest.');
      this.addItem('key', 'key');
    },

    openDoor() {
      if (this.flags.doorOpen) return this.say('The door is already open.');
      if (!this.flags.hookFound) return this.say('The key is out of reach; I need a hook.');
      if (!this.has('key')) return this.say('The door is locked. I need the key.');
      this.removeItem('key');
      this.flags.doorOpen = true;
      this.say('The key turns, and the lighthouse door opens.');
    },

    pourOil() {
      if (!this.flags.doorOpen) return this.say('I need to get inside before I can use the oil.');
      if (this.flags.oilPoured) return this.say('The lamp already has oil.');
      if (!this.has('oil')) return this.say('I need to find some oil.');
      this.removeItem('oil');
      this.flags.oilPoured = true;
      this.say('I pour the oil into the lamp.');
    },

    lightLamp() {
      if (this.lampLit) return this.say('The lighthouse lamp is already shining.');
      if (!this.flags.oilPoured) return this.say('The lamp needs oil first.');
      if (!this.has('lantern')) return this.say('I need the lantern to light the lamp.');
      this.lampLit = true;
      this.flags.lampLit = true;
      this.say('The lamp catches, sending its beam out across the dark sea.');
    },
  };

  return game;
}
