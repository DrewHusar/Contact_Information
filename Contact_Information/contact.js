import {
    createContact,
    saveContact,
    getContact,
    clearContact
} from "./lib_contact.js";


// Shortcut for document.querySelector().
const getElement = selector => {
    return document.querySelector(selector);
};


// Clear all error messages.
const clearMessages = () => {

    const errorSpans =
        document.querySelectorAll(
            "form span"
        );

    for (const span of errorSpans) {
        span.textContent = "";
    }
};


// Display saved information on the form.
const displayContact = () => {

    const contact = getContact();


    getElement("#name").value =
        contact.name;

    getElement("#email").value =
        contact.email;

    getElement("#phone").value =
        contact.phone;

    getElement("#zip").value =
        contact.zip;

    getElement("#dob").value =
        contact.dob.toUniversalFormatString();
};


// Display information on confirm.html.
const displayConfirmPage = () => {

    const contact = getContact();


    getElement("#lbl_name").textContent =
        contact.name;

    getElement("#lbl_email").textContent =
        contact.email;

    getElement("#lbl_phone").textContent =
        contact.phone;

    getElement("#lbl_zip").textContent =
        contact.zip;

    getElement("#lbl_dob").textContent =
        contact.dob.toDateString();
};


// Wait until the HTML is loaded.
document.addEventListener(
    "DOMContentLoaded",
    () => {

        const form =
            getElement("#contactForm");


        /*
         * INDEX PAGE
         */
        if (form) {

            displayContact();


            form.addEventListener(
                "submit",
                event => {

                    event.preventDefault();

                    clearMessages();


                    const name =
                        getElement("#name").value;

                    const email =
                        getElement("#email").value;

                    const phone =
                        getElement("#phone").value;

                    const zip =
                        getElement("#zip").value;

                    const dob =
                        getElement("#dob").value;


                    const contact =
                        createContact(
                            name,
                            email,
                            phone,
                            zip,
                            dob
                        );


                    let valid = true;


                    // Validate name.
                    if (contact.name === "") {

                        getElement(
                            "#name_error"
                        ).textContent =
                            "Please enter your name.";

                        valid = false;
                    }


                    // Validate email or phone.
                    if (
                        contact.email === "" &&
                        contact.phone === ""
                    ) {

                        getElement(
                            "#email_error"
                        ).textContent =
                            "Please enter an email or phone.";

                        valid = false;
                    }


                    // Validate email.
                    if (contact.email !== "") {

                        const emailPattern =
                            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                        if (
                            !emailPattern.test(
                                contact.email
                            )
                        ) {

                            getElement(
                                "#email_error"
                            ).textContent =
                                "Please enter a valid email.";

                            valid = false;
                        }
                    }


                    // Validate phone.
                    if (contact.phone !== "") {

                        const phonePattern =
                            /^\d{3}-\d{3}-\d{4}$/;


                        if (
                            !phonePattern.test(
                                contact.phone
                            )
                        ) {

                            getElement(
                                "#phone_error"
                            ).textContent =
                                "Use 555-123-4567 format.";

                            valid = false;
                        }
                    }


                    // Validate ZIP code.
                    const zipPattern =
                        /^\d{5}$/;


                    if (
                        !zipPattern.test(
                            contact.zip
                        )
                    ) {

                        getElement(
                            "#zip_error"
                        ).textContent =
                            "Please enter a 5 digit ZIP.";

                        valid = false;
                    }


                    // Validate DOB.
                    if (contact.dob.isInvalid) {

                        getElement(
                            "#dob_error"
                        ).textContent =
                            "Please enter a valid DOB.";

                        valid = false;

                    } else if (
                        contact.dob.isNotInPast
                    ) {

                        getElement(
                            "#dob_error"
                        ).textContent =
                            "DOB must be in the past.";

                        valid = false;
                    }


                    /*
                     * If everything is valid,
                     * save the Contact object.
                     */
                    if (valid) {

                        saveContact(contact);


                        /*
                         * Move to the confirmation
                         * page AFTER saving.
                         */
                        window.location.href =
                            "./confirm.html";
                    }
                }
            );


            // Reset button.
            form.addEventListener(
                "reset",
                () => {

                    clearMessages();

                    clearContact();
                }
            );
        }


        /*
         * CONFIRMATION PAGE
         */
        else if (
            getElement("#confirm")
        ) {

            displayConfirmPage();
        }

    }
);