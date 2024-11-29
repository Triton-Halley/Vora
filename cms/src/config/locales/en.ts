import category from "@/components/cms/categories/category-list";
import { title } from "process";

export default {
    dashboard: {
        name: "Triton CMS",
        navigation: {
            dashboard: "Dashboard",
            articles: "Articles",
            users: "Users",
            settings: "Settings",
            categories: "Categories",
            assets: "Assets",
            general: "General",
            comments: "Comments",
            faq: "FAQ",
            contactus: "Contact us",
            partnership: "Partnership & Cooperation",
            ourteam: "Our Team",
            stocks: "Stocks",
            content: "Content",
            services: "Services",
            gallery: "Gallery",
            communication: "Communication",
            smspanel: "SMSPanel",
            sections: "Sections",
            roles: "Roles",
            theme: "Theme",
            connectionnode: "Connection Node",
            signout: "Signout",
            feedback: "Feedback"
        },
        home: {
            charts: {
                applicationViews: {
                    title: "Web Application Visitors",
                    yAxis: {
                        text: "Visits"
                    }
                }
            }
        },
        article: {
            header: {
                articles: "Articles",
                newArticle: "New Article"
            },
            filterButton: {
                search: {
                    placeholder: "Search"
                }
            },
            table: {
                header: {
                    id: "ID",
                    articleName: "Article Name",
                    author: "Author",
                    dateCreated: "Date Created",
                    lastUpdate: "Last Update",
                    category: "Category",
                    tags: "Tags",
                    status: "Status",
                    readingTime: "Reading Time",
                    summery: "Summery"
                }
            },
            edit: {
                links: {
                    back: "Back to Articles",
                    meta_data_edit: "Edit Meta Data"
                },

                form: {
                    labels: {
                        title: "Title",
                        readingTime: "Reading Time",
                        category: "Category",
                        status: "Article Status",
                        coverImage: "Article Cover Image",
                        summery: "Summery"
                    },
                    articleStatus: {
                        publish: "Publish",
                        draft: "Draft",
                        review: "Review",
                        archive: "Archive"
                    },
                    save: "Save",
                    cancel: "Cancel",
                    minute: "Minute"
                }
            },
            metatags: {
                header: {
                    metatags: "Meta Tags"
                },
                form: {
                    labels: {
                        description: "Description",
                        robots: "Robots",
                        googlebot: "Google Bot",
                        google: "Google",
                        google_site_verification: "Google Site Verification",
                        content_type: "Content Type",
                        charset: "Charset",
                        refresh: "Refresh",
                        viewport: "Viewport",
                        rating: "Rating",
                        googlebot_news: "Googlebot News",
                    }
                }
            }
        },
        category: {
            header: {
                categories: "Categories",
                "newCategory": "Create New Category"
            },
            filterButton: {
                search: {
                    placeholder: "Search"
                }
            },
            table: {
                header: {
                    id: "ID",
                    name: "Category Name",
                    description: "Description",
                    author: "Author",
                    dateCreated: "Date Created",
                    lastUpdate: "Last Update"
                },

            },
            form: {
                labels: {
                    name: "Name",
                    description: "Description",
                },
                placeholders: {
                    description: "Description",

                }
            }
        },
        user: {
            header: {
                users: "Users",
                newUser: "Create New User"
            },
            filterButton: {
                search: {
                    placeholder: "Search"
                }
            },
            table: {
                header: {
                    id: "ID",
                    name: "Name",
                    email: "Email",
                    status: "Status",
                    role: "Role",
                    dateCreated: "Date Created",
                    lastUpdate: "Last Update"
                }
            },
            form: {
                labels: {
                    name: "Name",
                    description: "Description",
                    status: "Status",
                    role: "Role",
                    email: "Email",
                    password: "Password"
                },

                placeholders: {
                    description: "Description",

                }
            }
        },
        comments: {
            headers: {
                comments: "Comments",

            },
            table: {
                header: {
                    id: "ID",
                    username: "Username",
                    email: "Email",
                    status: "Status",
                    comment: "Comment",
                    dateCreated: "Date Created",
                    lastUpdate: "Last Update"
                },
                placeholder: {
                    status: "Status",
                    publish: "Publish",
                    draft: "Draft"
                }
            },
        },
        feedback: {
            headers: {
                feedback: "Feedback",
                back: "Back"
            },
            filterButton: {
                search: {
                    placeholder: "Search"
                },
            },
            table: {
                header: {
                    id: "ID",
                    firstname: "Firstname",
                    lastname: "Lastname",
                    phone: "Phone",
                    email: "Email",
                    message: "Message",
                    attachment: "Attachment",
                    status: "Status",
                    feedback_response: "Feedback Response",
                    created_date: "Created Date",
                    updated_date: "Update Date"
                }
            },
            form: {
                feedback_status: {
                    pending: "Pending",
                    approve: "Approve",
                    reject: "Reject"
                }
            }
        },
        general: {
            submit: "Submit",
            "back_to_dashboard": "Back to Home Dashboard",
            "try_again": "Try Again",
            "not_found": "Page not found",
            "not_found_message": "Sorry, we couldn't find the page you're looking for.",
            active: "Active",
            inActive: "In Active",
            admin: "Admin",
            "pending": "Pending",
            "approve": "Approve",
            "reject": "Reject",
            popover: {
                "delete": "Delete",
                "cancel": "Cancel",
                update: "Update"
            },
            loadmore: "Load More"
        },
        faq: {
            header: {
                faq: "FAQ",
                newFaq: "Create new FAQ"
            },
            filterButton: {
                search: {
                    placeholder: "Search"
                },
                newfaq: "New FAQ"
            },
            table: {
                header: {
                    id: "ID",
                    question: "Question",
                    answer: "Answer",
                    dateCreated: "Date Created",
                    lastUpdate: "Last Update"
                },

            },
            form: {
                labels: {
                    question: "Question",
                    answer: "Answer",
                },
                placeholders: {
                    question: "Question",
                    answer: "Answer",

                }
            }
        },
        contactus: {
            header: {
                contactus: "Contact us Form"
            },
            filterButton: {
                search: {
                    placeholder: "Search"
                },
            },
            table: {
                header: {
                    id: "ID",
                    name: "Name",
                    email: "Email",
                    phoneNumber: "Phone Number",
                    subject: "Subject",
                    message: "Message",
                    created_date: "Created Date",
                    updated_date: "Update Date"
                },
                placeholder: {
                    status: "Status",
                    publish: "Publish",
                    draft: "Draft"
                }
            },

        },
        partnership: {
            header: {
                partnership: "Partnership and Cooperation Request",
                "application_detail": "Application Detail",
                "ExportPDF": "Export PDF",
                "back": "Back"
            },
            filterButton: {
                search: {
                    placeholder: "Search"
                },
            },
            table: {
                header: {
                    id: "ID",
                    name: "Name",
                    type: "Type",
                    status: "Status",
                    phone: "Phone",
                    dateCreated: "Date Created",
                    lastUpdate: "Last Update"
                },

            },
            form: {
                headers: {
                    Identity: "Identity Information",
                    skills: "Skills",
                    requested_stock: "Requested Stock",
                    request_position: "Request Position",
                    relations: "Relations",
                    referer_persons: "Referer Persons",
                    personal_information: "Personal Information",
                    job_record: "Job record",
                    job_information: "Job Information",
                    education: "Education Information",
                    courses: "Courses Information",
                    appearance_profile: "Appearance Information",
                    "status": "Status",
                    "response_message": "Response Message"
                },
                labels: {
                    type: "Type",
                    firstName: "First Name",
                    lastName: "Last Name",
                    fatherName: "Father Name",
                    nationalId: "National ID",
                    birthdayDate: "Birthday Date",
                    birthLocation: "Birth Location",
                    gender: "Gender",
                    religion: "Religion",
                    nationality: "Nationality",
                    avatar: "Avatar",
                    blood_type: "Blood Type",
                    height: "Height",
                    weight: "Weight",
                    physical_status: "Physical Status",
                    special_disease: "Special Disease",
                    surgical_history: "Surgical History",
                    medications: "Medication",
                    course_title: "Course Title",
                    organization_name: "Organization",
                    year_of_course: "Year Of Course",
                    duration_of_course: "Duration Of Course",
                    description: "Description",
                    degree: "Degree",
                    field: "Field",
                    university: "University",
                    startedYear: "Started Year",
                    endYear: "End Year",
                    grade: "Grade",
                    certificate: "Certificate",
                    start_availability_date: "Start Availability Date",
                    current_hospital_staff: "Current Hospital Staff",
                    previous_hospital_experience: "Previous Hospital Experience",
                    currently_employed: "Currently Employed",
                    willing_to_work_at_two_places: "Willing To Work At Two Places",
                    retired_or_bought_out: "Retired Or Bought Out",
                    military_person: "Military Person",
                    type_insurance: "Type Insurance",
                    total_year_of_insurance: "Total Year Of Insurance",
                    has_insurance_history: "Has Insurance History",
                    company_name: "Company Name",
                    position: "Position",
                    termination_reason: "Termination Reason",
                    noWorkExperience: "No Work Experience",
                    marital_status: "Marital Status",
                    partner_name: "Partner Name",
                    partner_education: "Partner education",
                    partner_job: "Partner Job",
                    partner_workspace: "Partner Workspace",
                    num_of_children: "Number of Children",
                    militaryServiceStatus: "Military Service Status",
                    fatherEducation: "Father Education",
                    fatherJob: "father Job",
                    motherEducation: "Mother Education",
                    motherJob: "Mother Job",
                    residenceStatus: "Residence Status",
                    cityOfResidence: "City Of Residence",
                    addressOfResidence: "Address Of Residence",
                    homeTel: "Home Tel",
                    durationAtCurrentResidence: "Duration At Current Residence",
                    relation: "Relation",
                    duration_of_acquaintance: "Duration Of Acquaintance",
                    type_of_acquaintance: "Type Of Acquaintance",
                    job: "Job",
                    workplace_name: "Workplace Name",
                    tel: "Telephone",
                    relation_one_first_name: "Relation One first Name",
                    relation_one_last_name: "Relation One Last Name",
                    relation_one_type_of_relation: "Relation One Type Of Relation",
                    relation_one_job: "Relation One Job",
                    relation_one_workspace_name: "Relation One Workspace Name",
                    relation_one_phone: "Relation One Phone",
                    relation_two_first_name: "Relation Two first Name",
                    relation_two_last_name: "Relation Two Last Name",
                    relation_two_type_of_relation: "Relation Two Type Of Relation",
                    relation_two_job: "Relation Two Job",
                    relation_two_workspace_name: "Relation Two Workspace Name",
                    relation_two_phone: "Relation Two Phone",
                    job_field: "Job Field",
                    job_requested: "Requested Job ",
                    job_type: "Job Type",
                    requested_salary: "Requested Salary",
                    plan_end: "Plan End",
                    hasPlanEnd: "has Plan End",
                    plan_end_code: "Plan End Code",
                    plan_end_date: "Plan End Date",
                    plan_end_certificate: "Plan End Certificate",
                    requested_shift: "Requested Shift",
                    stock_type: "Stock Type",
                    stock_value: "Stock Value",
                    computer_skill: "Computer Skill",
                    word_skill: "Word Skill",
                    excel_skill: "Excel Skill",
                    powerpoint_skill: "Powerpoint Skill",
                    rahkaran_sofware_skill: "Rahkaran Software Skill",
                    kasra_software_skill: "Kasra Software Skill",
                    didgah_software_skill: "Didgah Software Skill",
                    his_software_skill: "His Software Skill",
                    other_computer_skills: "Other Computer Skills",
                    english_skill: "English Skill",
                    english_certificate: "English Certificate",
                    arabic_skill: "Arabic Skill",
                    other_language_description: "Other Language",
                    dialects_accents_description: "Dialects Accents ",
                    other_skills: "Other Skills",


                }
            }
        },
        ourteamRole: {
            header: {
                teamRole: "Team Role",
                back: "Back"
            },
            filterButton: {
                search: {
                    placeholder: "Search"
                },
            },
            buttons: {
                "create_role": "Create Role"
            },
            table: {
                header: {
                    id: "ID",
                    name: "Name",
                    dateCreated: "Date Created",
                    lastUpdate: "Last Update"
                }
            },
            form: {
                labels: {
                    name: "Name",
                },
            }
        },
        ourteam: {
            header: {
                ourteam: "Our Team",
            },
            filterButton: {
                search: {
                    placeholder: "Search"
                },
            },
            buttons: {
                "create_profile": "Create Profile"
            },
            table: {
                header: {
                    id: "ID",
                    name: "Name",
                    role: "Role",
                    description: "Description",
                    avatar: "Avatar",
                    dateCreated: "Date Created",
                    lastUpdate: "Last Update"
                },
            },
            form: {
                labels: {
                    name: "Name",
                    role: "Role",
                    description: "Description",
                    avatar: "Avatar"
                },
            }

        },
        stocks: {
            header: {
                stocks: "Stocks",
            },
            filterButton: {
                search: {
                    placeholder: "Search"
                },
            },
            buttons: {
                "create_stock": "Create Stock"
            },
            table: {
                header: {
                    id: "ID",
                    stock_name: "Stock Name",
                    stock_value: "Stock Value",
                    dateCreated: "Date Created",
                    lastUpdate: "Last Update"
                },
            },
            form: {
                labels: {
                    stock_name: "Stock Name",
                    stock_value: "Stock Value",
                },
            }
        },
        messages: {
            "are_you_sure_?": "Are you sure ?",
            "article_created_successfully": "Article created successfully",
            "article_updated_successfully": "Article updated successfully",
            "article.moved.to.trash.successfully": "Article moved to trash successfully",
            "asset_successfully_uploaded": "Asset successfully uploaded",
            "asset_successfully_deleted": "Asset successfully deleted",
            "alt_attribute_image_edit_description": "A brief image description for screen readers and SEO",
            "no_index_attribute_image_edit_description": "This image won't be indexed by search engines",
            "asset_attribute_updated_successfully": "Asset attribute updated successfully",
            "category_successfully_moved_to_trash": "Category successfully moved to trash",
            "category.created.successfully": "Category created successfully",
            "category.updated.successfully": "Category updated successfully",
            "user_successfully_moved_to_trash": "User successfully moved to trash",
            "user_successfully_created": "User successfully created",
            "user_successfully_updated": "User successfully updated",
            "faq_successfully_moved_to_trash": "faq successfully moved_to_trash",
            "faq_successfully_updated": "faq successfully updated",
            "faq_successfully_created": "faq successfully created",
            "profile_successfully_moved_to_trash": "Profile Successfully Moved To Trash",
            "profile_successfully_created": "Profile Successfully Created",
            "profile_successfully_updated": "Profile Successfully Updated",
            "stocks_successfully_moved_to_trash": "Stocks Successfully Moved To Trash",
            "stocks_successfully_created": "Stocks Successfully Created",
            "stocks_successfully_updated": "Stocks Successfully Updated",
            "edit_comment_status": "Edit Comment Status",
            "comment_updated_successfully": "Comment Updated Successfully",
            "something_went_wrong": "Sorry! Something Went Wrong Please Try again",
            "partnership_status_updated_successfully": "Partnership Request Status Updated Successfully",
            "partnership_request_moved_to_trash_successfully": "Partnership Request Moved to Trash Successfully",
            "contact_us_request_moved_to_trash_successfully": "Contact us Request Moved to Trash Successfully",
            "feedback_moved_to_trash_successfully": "Feedback Moved to Trash Successfully",
            "update_feedback_status_successfully": "Feedback Status Updated Successfully",
            "update.role.successfully": "Role Updated Successfully",
            "role.move.to.trash.successfully": "Role Move to Trash Successfully",
            "role.created.successfully": "Role Created Successfully"
        },
        signin: {
            form: {
                labels: {
                    "email": "Email",
                    "password": "Password",
                    "submit": "Submit",
                    "Signin": "Signin"
                },
                "forget_your_password_?": "Forget your password ?",
                "reset_password": "Reset Password"
            },
            messages: {
                "signin_successfully": "Sign in Successfully"
            }
        },
        forgetpassword: {
            form: {
                labels: {
                    "email": "Email",
                    "new_password": "New Password",
                    "repeat_password": "Repeat Password"
                },
                "send_email": "Send Email",
                "email_sent": "Email sent!",
                "signin": "Signin",
                "resend": "Resend",
                "back_to_sigin": "Back to Signin",
                "Remember_your_password_?": "Remember your password ?",
                "email_not_received?": "Email not received ?",
                "change_password": "Change Password"
            },
            paragraph: {
                forgetPasswordDetail: "Don't worry,happens to the best of us. Type your email to reset your password.",
                emailSent: "We have sent an email with a link to reset your password",

            },
            messages: {
                "password_successfully_changed": "Password successfully changed"
            }
        }
    }
}