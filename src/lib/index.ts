export function tarixFormatla(tarix: string | number | Date) {
    const date = new Date(tarix); // String olsa da problem deyil, avtomatik parse edir

    if (isNaN(date.getTime())) return "Tarix tapılmadı";

    const ayAdlari = [
        'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun',
        'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'
    ];

    const gun = date.getUTCDate();
    const ay = ayAdlari[date.getUTCMonth()];
    const il = date.getUTCFullYear();

    return `${gun} ${ay} ${il}`;
}
