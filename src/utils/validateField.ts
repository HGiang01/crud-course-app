type textInclude = "all" | "numAndStr" | "str" | "num"; 

class validator {
    static string(str: string, type: textInclude = "all", min: number = 1, max: number = 255): boolean {
        if (!str) return false;

        // Remove whitespace
        str = str.trim();

        // Check length
        if (str.length == 0) return false;
        else if (str.length < min) return false;
        else if (str.length > max) return false;

        // Check include
        if (type != "all") {
            if (type == "numAndStr") return /^[A-Za-z0-9 ]+$/.test(str);
            else if (type == "str") return /^[A-Za-z ]+$/.test(str);
            else if (type == "num") return /^[0-9 ]+$/.test(str); 
        };

        return true;
    }
}

export { validator };
