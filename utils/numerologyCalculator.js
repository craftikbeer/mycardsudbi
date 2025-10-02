function calculateNumerologyNumbers(data) {
  try {
    const { fullName, birthDate } = data;
    
    const reduceNumber = (num) => {
      while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
        num = num.toString().split('').reduce((sum, digit) => sum + parseInt(digit), 0);
      }
      return num;
    };

    const dateOnly = birthDate.replace(/-/g, '');
    const lifePath = reduceNumber(
      dateOnly.split('').reduce((sum, digit) => sum + parseInt(digit), 0)
    );

    const letterValues = {
      'а': 1, 'б': 2, 'в': 3, 'г': 4, 'д': 5, 'е': 6, 'ё': 6, 'ж': 7, 'з': 8, 'и': 9,
      'й': 1, 'к': 2, 'л': 3, 'м': 4, 'н': 5, 'о': 6, 'п': 7, 'р': 8, 'с': 9, 'т': 1,
      'у': 2, 'ф': 3, 'х': 4, 'ц': 5, 'ч': 6, 'ш': 7, 'щ': 8, 'ъ': 9, 'ы': 1, 'ь': 2,
      'э': 3, 'ю': 4, 'я': 5,
      'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5, 'f': 6, 'g': 7, 'h': 8, 'i': 9,
      'j': 1, 'k': 2, 'l': 3, 'm': 4, 'n': 5, 'o': 6, 'p': 7, 'q': 8, 'r': 9,
      's': 1, 't': 2, 'u': 3, 'v': 4, 'w': 5, 'x': 6, 'y': 7, 'z': 8
    };

    const nameValue = fullName.toLowerCase()
      .split('')
      .filter(char => letterValues[char])
      .reduce((sum, char) => sum + letterValues[char], 0);
    
    const destiny = reduceNumber(nameValue);

    const vowels = 'аеёиоуыэюяaeiouy';
    const soulValue = fullName.toLowerCase()
      .split('')
      .filter(char => vowels.includes(char) && letterValues[char])
      .reduce((sum, char) => sum + letterValues[char], 0);
    
    const soul = reduceNumber(soulValue);

    const personalityValue = nameValue - soulValue;
    const personality = reduceNumber(personalityValue);

    const maturity = reduceNumber(lifePath + destiny);

    return {
      lifePath,
      soul,
      personality,
      destiny,
      maturity
    };
  } catch (error) {
    console.error('Numerology calculation error:', error);
    return {
      lifePath: 1,
      soul: 1,
      personality: 1,
      destiny: 1,
      maturity: 1
    };
  }
}