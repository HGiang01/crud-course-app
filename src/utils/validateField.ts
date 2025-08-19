

type textInclude = "all" | "numAndStr" | "str" | "num"; 

class validator {
    static string(str: string, type: textInclude = "all", min: number = 1, max: number = 255): string {
        // Remove whitespace
        str = str.trim();

        // Check length
        if (str.length == 0) return 'Invalid input field (includes whitespaces)';
        if (str.length < min) return `Input length must be greater than ${min}`;
        if (str.length > max) return `Input length must be less than or equal ${max}`;

        // Check include
        if (type != "all") {
            if (type == "numAndStr" && ! /^[A-Za-z0-9\s.,!?;:()\-_@#$%&*+=\/\\'"<>[\]{}|~`]+$/.test(str)) {
                return 'Invalid input field (includes characters other than letters and numbers)';
            }
            else if (type == "str" && ! /^[A-Za-z\s.,!?;:()\-_@#$%&*+=\/\\'"<>[\]{}|~`]+$/.test(str)) {
                return 'Invalid input field (includes characters other than letters)';
            }
            else if (type == "num" && ! /^[0-9 ]+$/.test(str)) {
                return 'Invalid input field (includes characters other than numbers)';
            }; 
        };

        return '';
    };
};

export { validator };
