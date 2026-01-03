// Demo mode - provides realistic farming advice without API key
// Uses predefined responses for each soil type

const demoResponses = {
  'Black soil': `• What is Black Soil? Black soil is dark, fertile, and holds water very well. Good for deep roots and plant growth.

• Suitable Crops: Cotton, Sorghum (Jowar), Chickpea (Bengal gram), Maize, Sugarcane, Wheat.

• Water Requirement: Medium

• Best Growing Season: Kharif (June-October) for cotton and jowar; Rabi (October-March) for chickpea and wheat.

• Simple Farming Tip: Black soil is sticky when wet. Plant after rains in Kharif season. Add compost before planting to improve soil health.`,

  'Red soil': `• What is Red Soil? Red soil is reddish in color and good for most crops. It drains water faster than black soil but needs regular watering.

• Suitable Crops: Groundnut, Maize, Pulse crops, Cotton, Chili, Turmeric, Tobacco.

• Water Requirement: Medium to High

• Best Growing Season: Kharif (June-October) for most crops; can also grow vegetables in Rabi season with irrigation.

• Simple Farming Tip: Red soil dries out faster. Use mulching (cover the soil with dried grass) to keep moisture. Water regularly during dry months.`,

  'Alluvial soil': `• What is Alluvial Soil? Alluvial soil is very fertile, light in color, and found near rivers. It is excellent for farming and easy to work with.

• Suitable Crops: Rice, Wheat, Sugarcane, Vegetables, Fruits (Mango, Banana), Jute.

• Water Requirement: High (especially for rice)

• Best Growing Season: Kharif (June-October) for rice; Rabi (October-March) for wheat; Year-round for vegetables with irrigation.

• Simple Farming Tip: Alluvial soil is best for rice farming. Maintain water level in fields. Grow two crops per year - rice in Kharif and wheat in Rabi.`,

  'Lateritic soil': `• What is Lateritic Soil? Lateritic soil is hard, red/brown, and has low fertility. It needs good fertilizer and water management.

• Suitable Crops: Coconut, Cashew, Tea, Coffee, Spices (Pepper, Cardamom), Vegetables with compost.

• Water Requirement: High

• Best Growing Season: Monsoon season (June-September) for rain-fed crops; Year-round with irrigation for vegetables.

• Simple Farming Tip: Add lots of compost or cow dung to improve fertility. Use drip irrigation to save water. Grow trees (coconut, cashew) which are well-suited to this soil.`,

  'Sandy loam soil': `• What is Sandy Loam Soil? Sandy loam is light, drains well, and warms up quickly. Good for vegetables and light crops.

• Suitable Crops: Groundnut, Vegetables (Carrot, Onion, Potato), Melons, Fruits, Wheat in Rabi season.

• Water Requirement: High (needs frequent watering)

• Best Growing Season: Kharif (June-October) for groundnut and vegetables; Rabi for wheat and potatoes.

• Simple Farming Tip: Sandy loam dries out very fast. Water frequently but in small amounts. Add compost and manure to improve water retention.`,

  'Desert sandy soil': `• What is Desert Sandy Soil? Desert sandy soil is very light, drains extremely fast, and has low fertility. Needs special care and irrigation.

• Suitable Crops: Gram (Chickpea), Mustard, Groundnut, Vegetables with irrigation, Date Palm, Acacia trees.

• Water Requirement: Very High (regular irrigation needed)

• Best Growing Season: Rabi (October-March) is best; Limited Kharif crops due to low rainfall.

• Simple Farming Tip: Irrigation is essential - use drip or sprinkler systems. Add lots of organic manure and compost. Mulch to reduce water loss. Gram and mustard are most suitable crops.`
};

export function getDemoAdvice(soilType) {
  return demoResponses[soilType] || `• Soil Type: ${soilType}\n• Demo mode: Full farming advice available.\n• Note: Using demo data. Connect a real API for live recommendations.`;
}
