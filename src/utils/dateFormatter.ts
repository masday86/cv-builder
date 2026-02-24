export const formatExperienceDate = (dateString: string, language: 'id' | 'en'): string => {
    if (!dateString) return '';
    if (dateString.toLowerCase() === 'present') {
        return language === 'id' ? 'Sekarang' : 'Present';
    }

    const [year, month] = dateString.split('-');
    if (!year || !month) return dateString;

    const date = new Date(parseInt(year), parseInt(month) - 1);
    
    return new Intl.DateTimeFormat(language === 'id' ? 'id-ID' : 'en-US', {
        month: 'long',
        year: 'numeric'
    }).format(date);
};
