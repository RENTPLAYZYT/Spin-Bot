const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

global.wheel = global.wheel || [
  { name: "Common Sword", chance: 50 },
  { name: "Rare Sword", chance: 25 },
  { name: "Epic Sword", chance: 15 },
  { name: "Legendary Sword", chance: 5 }
];

module.exports = {
  data: new SlashCommandBuilder()
    .setName("wheel")
    .setDescription("Manage the spin wheel")
    
    .addSubcommand(sub =>
      sub
        .setName("add")
        .setDescription("Add an item")
        .addStringOption(option =>
          option
            .setName("name")
            .setDescription("Item name")
            .setRequired(true)
        )
        .addNumberOption(option =>
          option
            .setName("chance")
            .setDescription("Chance amount")
            .setRequired(true)
        )
    )

    .addSubcommand(sub =>
      sub
        .setName("remove")
        .setDescription("Remove an item")
        .addStringOption(option =>
          option
            .setName("name")
            .setDescription("Item name")
            .setRequired(true)
        )
    )

    .addSubcommand(sub =>
      sub
        .setName("list")
        .setDescription("View all wheel items")
    )

    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    const sub = interaction.options.getSubcommand();

    if (sub === "add") {
      const name = interaction.options.getString("name");
      const chance = interaction.options.getNumber("chance");

      global.wheel.push({ name, chance });

      return interaction.reply(`✅ Added ${name} (${chance}%)`);
    }

    if (sub === "remove") {
      const name = interaction.options.getString("name");

      global.wheel = global.wheel.filter(i => i.name !== name);

      return interaction.reply(`🗑 Removed ${name}`);
    }

    if (sub === "list") {
      return interaction.reply(
        "🎡 Wheel Items:\n" +
        global.wheel.map(i => `• ${i.name} - ${i.chance}%`).join("\n")
      );
    }
  }
};