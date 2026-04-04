function getFutureDate(daysAhead: number = 3): string {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
}

export const validUser = {
    username: process.env.USERNAME || 'John Doe',
    password: process.env.PASSWORD || 'ThisIsNotAPassword',
};

export const invalidUsers = {
    invalidUsername: 'Wrong User',
    invalidPassword: 'WrongPassword123',
};

export const appointmentData = {
    facilityTokyo: 'Tokyo CURA Healthcare Center',
    facilityHongkong: 'Hongkong CURA Healthcare Center',
    facilitySeoul: 'Seoul CURA Healthcare Center',
    visitDate: getFutureDate(3),
    comment: 'Playwright automated booking',
    updatedComment: 'Updated automated booking note',
};