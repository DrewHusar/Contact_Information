import Dob from "./lib_dob.js";


export class Contact {

    constructor(name, email, phone, zip, dob) {

        this.name = name ? name.trim() : "";

        this.email = email ? email.trim() : "";

        this.phone = phone ? phone.trim() : "";

        this.zip = zip ? zip.trim() : "";

        this.dob = new Dob(dob);
    }
}


// Create a Contact object.
export const createContact = (
    name,
    email,
    phone,
    zip,
    dob
) => {

    return new Contact(
        name,
        email,
        phone,
        zip,
        dob
    );
};


// Save the Contact object to session storage.
export const saveContact = contact => {

    const data = {
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        zip: contact.zip,
        dob: contact.dob.toUniversalFormatString()
    };

    sessionStorage.setItem(
        "contact",
        JSON.stringify(data)
    );
};


// Retrieve the Contact object.
export const getContact = () => {

    const saved =
        sessionStorage.getItem("contact");

    if (!saved) {

        return new Contact(
            "",
            "",
            "",
            "",
            ""
        );
    }


    try {

        const data = JSON.parse(saved);

        return new Contact(
            data.name,
            data.email,
            data.phone,
            data.zip,
            data.dob
        );

    } catch (error) {

        console.error(
            "Unable to read contact information.",
            error
        );

        return new Contact(
            "",
            "",
            "",
            "",
            ""
        );
    }
};


// Remove contact information.
export const clearContact = () => {

    sessionStorage.removeItem("contact");
};