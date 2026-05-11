const { SlashCommandBuilder } = require("discord.js");

// Default wheel (only used if not already set)
global.wheel = global.wheel || [
  { name: "300 CRR", chance: 50 },
  { name: "1K CRR", chance: 25 },
  { name: "3K CRR", chance: 15 },
  { name: "5K CRR", chance: 8 },
  { name: "10K CRR", chance: 2 },
  { name: "30K CRR", chance: 1 }
];

// Weighted random picker
function pickReward(items) {
  const total = items.reduce((sum, item) => sum + item.chance, 0);

  let random = Math.random() * total;

  for (const item of items) {
    if (random < item.chance) {
      return item;
    }
    random -= item.chance;
  }

  return items[0];
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName("spin")
    .setDescription("Spin the wheel and win CRR rewards"),

  async execute(interaction) {
    try {
      const reward = pickReward(global.wheel);

      await interaction.reply(
        `🎡 You spun the wheel!\n🎉 You won **${reward.name}**`
      );
    } catch (err) {
      console.error(err);

      if (!interaction.replied) {
        await interaction.reply("❌ Something went wrong while spinning.");
      }
    }
  }
};
