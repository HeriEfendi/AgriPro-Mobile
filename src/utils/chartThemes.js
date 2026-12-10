export const CHART_COLORS = {
  blue: '#3b82f6',
  emerald: '#10b981',
  amber: '#f59e0b'
};

export function getModernTooltip(formatter) {
  return {
    trigger: 'axis',
    backgroundColor: 'rgba(15, 23, 42, 0.94)',
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    padding: [8, 12],
    textStyle: { color: '#f8fafc', fontSize: 12 },
    extraCssText: 'box-shadow: 0 10px 25px -5px rgba(0,0,0,.3);border-radius:10px;',
    ...(formatter ? { formatter } : {})
  };
}

export function createAreaGradient(color, opacityTop = 0.28, opacityBottom = 0.02) {
  const hex = color.replace('#', '');
  const red = parseInt(hex.slice(0, 2), 16);
  const green = parseInt(hex.slice(2, 4), 16);
  const blue = parseInt(hex.slice(4, 6), 16);
  return {
    type: 'linear',
    x: 0,
    y: 0,
    x2: 0,
    y2: 1,
    colorStops: [
      { offset: 0, color: `rgba(${red}, ${green}, ${blue}, ${opacityTop})` },
      { offset: 1, color: `rgba(${red}, ${green}, ${blue}, ${opacityBottom})` }
    ]
  };
}
