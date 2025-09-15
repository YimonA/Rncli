export const getDateTime = (dateTime: string) => {
    const [date, timeWithZ] = dateTime.split('T');
    const time = timeWithZ.replace('Z', '');
    return { date, time };
};

export const getCreatedAt = (dateTime: string) => {
  const date = new Date(dateTime);

  // Format month, day, year
  const datePart = date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // Format time
  const timePart = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  });

  const formatted = `${datePart} at ${timePart}`;
  return { formatted };
};
