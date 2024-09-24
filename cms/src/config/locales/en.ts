import category from "@/components/cms/categories/category-list";
import { title } from "process";

export default {
    dashboard: {
        name: "Triton CMS",
        navigation: {
            dashboard: "Home",
            article: "Articles",
            users: "Users",
            settings: "Settings",
            categories: "Categories",
            assets: "Assets",
            general: "General",
            comments: "Comments",
            faq: "FAQ",
            contactus: "Contact us",
            partnership: "Partnership and Cooperation Request"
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
                        review: "Review"
                    },
                    save: "Save",
                    cancel: "Cancel"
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
                categories: "Categories"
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
                users: "Users"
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
                comments: "Comments"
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
        general: {
            submit: "Submit",
            active: "Active",
            inActive: "In Active",
            admin: "Admin",
            popover: {
                "delete": "Delete",
                "cancel": "Cancel",
                update: "Update"
            },
            loadmore: "Load More"
        },
        faq: {
            header: {
                faq: "FAQ"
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
        messages: {
            "are_you_sure_?": "Are you sure ?",
            "article_created_successfully": "Article created successfully",
            "article_updated_successfully": "Article updated successfully",
            "asset_successfully_uploaded": "Asset successfully uploaded",
            "asset_successfully_deleted": "Asset successfully deleted",
            "alt_attribute_image_edit_description": "A brief image description for screen readers and SEO",
            "no_index_attribute_image_edit_description": "This image won't be indexed by search engines",
            "asset_attribute_updated_successfully": "Asset attribute updated successfully",
            "category_successfully_moved_to_trash": "Category successfully moved to trash",
            "user_successfully_moved_to_trash": "User successfully moved to trash",
            "user_successfully_created": "User successfully created",
            "user_successfully_updated": "User successfully updated",
            "faq_successfully_moved_to_trash": "faq successfully moved_to_trash",
            "faq_successfully_updated": "faq successfully updated",
            "faq_successfully_created": "faq successfully created",
            "edit_comment_status": "Edit Comment Status",
            "comment_updated_successfully": "Comment Updated Successfully"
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