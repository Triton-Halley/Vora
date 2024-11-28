DROP SCHEMA IF EXISTS "cms";
CREATE SCHEMA "cms";

-- ----------------------------
-- Table structure for articles
-- ----------------------------
DROP TABLE IF EXISTS "cms"."articles";
CREATE TABLE "cms"."articles" (
  "id" uuid NOT NULL,
  "title" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "cover_image_id" uuid,
  "author_id" uuid NOT NULL,
  "status" int4 NOT NULL DEFAULT 0,
  "reading_time" int4,
  "content" jsonb NOT NULL,
  "tags" text COLLATE "pg_catalog"."default",
  "update_date" int8 NOT NULL,
  "create_date" int8 NOT NULL,
  "seo_detail_id" uuid,
  "deleted" int4 NOT NULL DEFAULT 0,
  "category_id" uuid,
  "summery" text COLLATE "pg_catalog"."default",
  "metatags" jsonb
)
;
COMMENT ON COLUMN "cms"."articles"."id" IS 'article id';
COMMENT ON COLUMN "cms"."articles"."cover_image_id" IS 'cover image id ';
COMMENT ON COLUMN "cms"."articles"."author_id" IS 'author id';
COMMENT ON COLUMN "cms"."articles"."status" IS 'status of article => 0 not publish / 1 published ';
COMMENT ON COLUMN "cms"."articles"."reading_time" IS 'reading time of article in minute';
COMMENT ON COLUMN "cms"."articles"."content" IS 'article content';
COMMENT ON COLUMN "cms"."articles"."update_date" IS 'last update date of article  ';
COMMENT ON COLUMN "cms"."articles"."create_date" IS 'creation date of article ';
COMMENT ON COLUMN "cms"."articles"."seo_detail_id" IS 'seo detail fk key';
COMMENT ON COLUMN "cms"."articles"."deleted" IS 'is article deleted ';
COMMENT ON COLUMN "cms"."articles"."category_id" IS 'id of category';
COMMENT ON COLUMN "cms"."articles"."summery" IS 'blog summery';
COMMENT ON COLUMN "cms"."articles"."metatags" IS 'article page meta tags';
COMMENT ON TABLE "cms"."articles" IS 'articles table ';

-- ----------------------------
-- Records of articles
-- ----------------------------

-- ----------------------------
-- Table structure for attachments
-- ----------------------------
DROP TABLE IF EXISTS "cms"."attachments";
CREATE TABLE "cms"."attachments" (
  "id" uuid NOT NULL,
  "file_name" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "url" text COLLATE "pg_catalog"."default" NOT NULL,
  "type" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "create_date" int8 NOT NULL,
  "update_date" int8 NOT NULL,
  "deleted" int4 NOT NULL,
  "attributes" jsonb
)
;
COMMENT ON COLUMN "cms"."attachments"."id" IS 'attachment Id';
COMMENT ON COLUMN "cms"."attachments"."file_name" IS 'attachment Name';
COMMENT ON COLUMN "cms"."attachments"."url" IS 'path of file in static route in web server ';
COMMENT ON COLUMN "cms"."attachments"."type" IS 'attachment extention | file type ';
COMMENT ON COLUMN "cms"."attachments"."create_date" IS 'creation date';
COMMENT ON COLUMN "cms"."attachments"."update_date" IS 'last update date ';
COMMENT ON COLUMN "cms"."attachments"."attributes" IS 'attachment attribute';
COMMENT ON TABLE "cms"."attachments" IS 'attachments table ';

-- ----------------------------
-- Records of attachments
-- ----------------------------

-- ----------------------------
-- Table structure for categories
-- ----------------------------
DROP TABLE IF EXISTS "cms"."categories";
CREATE TABLE "cms"."categories" (
  "id" uuid NOT NULL,
  "name" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "description" text COLLATE "pg_catalog"."default",
  "update_date" int8 NOT NULL,
  "create_date" int8 NOT NULL,
  "user_id" uuid NOT NULL,
  "deleted" int4 NOT NULL
)
;
COMMENT ON COLUMN "cms"."categories"."id" IS 'category id';
COMMENT ON COLUMN "cms"."categories"."name" IS 'category name';
COMMENT ON COLUMN "cms"."categories"."description" IS 'category description';
COMMENT ON COLUMN "cms"."categories"."update_date" IS 'update date of category ';
COMMENT ON COLUMN "cms"."categories"."create_date" IS 'creation date of category ';
COMMENT ON COLUMN "cms"."categories"."user_id" IS 'create tor of this category id';

-- ----------------------------
-- Records of categories
-- ----------------------------

-- ----------------------------
-- Table structure for comments
-- ----------------------------
DROP TABLE IF EXISTS "cms"."comments";
CREATE TABLE "cms"."comments" (
  "id" uuid NOT NULL,
  "username" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "comment" text COLLATE "pg_catalog"."default" NOT NULL,
  "article_id" uuid NOT NULL,
  "status" int4 NOT NULL DEFAULT 0,
  "deleted" int4 NOT NULL DEFAULT 0,
  "email" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "update_date" int8 NOT NULL,
  "create_date" int8 NOT NULL
)
;
COMMENT ON COLUMN "cms"."comments"."id" IS 'id of comment';
COMMENT ON COLUMN "cms"."comments"."username" IS 'username ';
COMMENT ON COLUMN "cms"."comments"."comment" IS 'user comment';
COMMENT ON COLUMN "cms"."comments"."article_id" IS 'id of article';
COMMENT ON COLUMN "cms"."comments"."status" IS '0 is not published and 1 is published';
COMMENT ON COLUMN "cms"."comments"."deleted" IS 'move comment to trash';
COMMENT ON COLUMN "cms"."comments"."email" IS 'user email';
COMMENT ON COLUMN "cms"."comments"."update_date" IS 'last time comment updated';
COMMENT ON COLUMN "cms"."comments"."create_date" IS 'date of creation of comment';
COMMENT ON TABLE "cms"."comments" IS 'users comments for article';

-- ----------------------------
-- Records of comments
-- ----------------------------

-- ----------------------------
-- Table structure for contactus
-- ----------------------------
DROP TABLE IF EXISTS "cms"."contactus";
CREATE TABLE "cms"."contactus" (
  "id" uuid  NOT NULL,
  "name" text  NOT NULL,
  "phonenumber" varchar(11) ,
  "email" text  NOT NULL,
  "subject" text  NOT NULL,
  "message" text  NOT NULL,
  "deleted" int4 NOT NULL DEFAULT 0,
  "created_date" int8 NOT NULL,
  "updated_date" int8 NOT NULL
)
;
COMMENT ON COLUMN "cms"."contactus"."id" IS 'id of contact form';
COMMENT ON COLUMN "cms"."contactus"."name" IS 'client name ';
COMMENT ON COLUMN "cms"."contactus"."phonenumber" IS 'phone number of client';
COMMENT ON COLUMN "cms"."contactus"."email" IS 'email of client';
COMMENT ON COLUMN "cms"."contactus"."subject" IS 'subject of message';
COMMENT ON COLUMN "cms"."contactus"."message" IS 'client message ';
COMMENT ON COLUMN "cms"."contactus"."deleted" IS 'trash';
COMMENT ON TABLE "cms"."contactus" IS 'contact us form ';

-- ----------------------------
-- Records of contactus
-- ----------------------------

-- ----------------------------
-- Table structure for faq
-- ----------------------------
DROP TABLE IF EXISTS "cms"."faq";
CREATE TABLE "cms"."faq" (
  "id" uuid NOT NULL,
  "question" text COLLATE "pg_catalog"."default" NOT NULL,
  "answer" text COLLATE "pg_catalog"."default",
  "update_date" int8 NOT NULL,
  "create_date" int8 NOT NULL,
  "deleted" int4 NOT NULL DEFAULT 0
)
;
COMMENT ON COLUMN "cms"."faq"."id" IS 'id of faq';
COMMENT ON COLUMN "cms"."faq"."question" IS 'question';
COMMENT ON COLUMN "cms"."faq"."answer" IS 'answer';
COMMENT ON COLUMN "cms"."faq"."update_date" IS 'updated date';
COMMENT ON COLUMN "cms"."faq"."create_date" IS 'date of creation';
COMMENT ON COLUMN "cms"."faq"."deleted" IS 'is faq deleted (trash)';
COMMENT ON TABLE "cms"."faq" IS 'faq';

-- ----------------------------
-- Records of faq
-- ----------------------------

-- ----------------------------
-- Table structure for feedback
-- ----------------------------
DROP TABLE IF EXISTS "cms"."feedback";
CREATE TABLE "cms"."feedback" (
  "id" uuid NOT NULL,
  "firstname" varchar(256)  NOT NULL,
  "lastname" varchar(256)  NOT NULL,
  "phone" varchar(11)  NOT NULL,
  "email" varchar(256) ,
  "message" text  NOT NULL,
  "attachment_id" uuid,
  "deleted" int4 NOT NULL DEFAULT 0,
  "created_date" int8 NOT NULL,
  "updated_date" int8 NOT NULL,
  "status" varchar  NOT NULL,
  "feedback_response" text 
)
;

-- ----------------------------
-- Records of feedback
-- ----------------------------

-- ----------------------------
-- Table structure for our_team
-- ----------------------------
DROP TABLE IF EXISTS "cms"."our_team";
CREATE TABLE "cms"."our_team" (
  "id" uuid  NOT NULL,
  "name" varchar(256)  NOT NULL,
  "role" varchar(256)  NOT NULL,
  "description" text ,
  "attachment_id" uuid,
  "role_id" uuid,
  "created_date" int8 NOT NULL,
  "updated_date" int8 NOT NULL,
  "deleted" int4 NOT NULL DEFAULT 0
)
;

-- ----------------------------
-- Records of our_team
-- ----------------------------

-- ----------------------------
-- Table structure for partnership_cooperation_requests
-- ----------------------------
DROP TABLE IF EXISTS "cms"."partnership_cooperation_requests";
CREATE TABLE "cms"."partnership_cooperation_requests" (
  "id" uuid NOT NULL,
  "application" jsonb,
  "update_date" int8,
  "create_date" int8,
  "deleted" int4,
  "phone" varchar(11) COLLATE "pg_catalog"."default" NOT NULL,
  "status" varchar(50) COLLATE "pg_catalog"."default" NOT NULL,
  "response_message" text COLLATE "pg_catalog"."default"
)
;

-- ----------------------------
-- Records of partnership_cooperation_requests
-- ----------------------------

-- ----------------------------
-- Table structure for seo
-- ----------------------------
DROP TABLE IF EXISTS "cms"."seo";
CREATE TABLE "cms"."seo" (
  "id" uuid NOT NULL,
  "open_graph" varchar ,
  "meta_data" int4
)
;
COMMENT ON COLUMN "cms"."seo"."id" IS 'id of seo';
COMMENT ON COLUMN "cms"."seo"."open_graph" IS 'open_graph detail ';
COMMENT ON COLUMN "cms"."seo"."meta_data" IS 'meta_data detail';
COMMENT ON TABLE "cms"."seo" IS 'article SEO Configuration';

-- ----------------------------
-- Records of seo
-- ----------------------------

-- ----------------------------
-- Table structure for stocks
-- ----------------------------
DROP TABLE IF EXISTS "cms"."stocks";
CREATE TABLE "cms"."stocks" (
  "id" uuid NOT NULL,
  "stock_name" varchar(256) COLLATE "pg_catalog"."default" NOT NULL,
  "stock_value" int4 NOT NULL DEFAULT 0,
  "created_date" int8 NOT NULL,
  "updated_date" int8 NOT NULL,
  "deleted" int4 NOT NULL DEFAULT 0
)
;

-- ----------------------------
-- Records of stocks
-- ----------------------------
INSERT INTO "cms"."stocks" VALUES ('5bdd3d4b-d372-45de-a5e2-ae3432bdd879', 'بیهوشی', 30, 1728386073608, 1728386073608, 0);
INSERT INTO "cms"."stocks" VALUES ('13bfa911-11a5-44db-b2e0-0b29628042f1', 'داروخانه', 16, 1728386095906, 1728386095906, 0);
INSERT INTO "cms"."stocks" VALUES ('41089ad6-14c7-4ffd-9edf-9e9114ca3716', 'داخلی قلب', 22, 1728386151841, 1728386151841, 0);
INSERT INTO "cms"."stocks" VALUES ('b450744c-af57-4045-bc47-a7c66992a91b', 'آزمایشگاه', 16, 1728386164869, 1728386164869, 0);
INSERT INTO "cms"."stocks" VALUES ('91584b83-0dbc-45dd-a1c3-648f707a6c2b', 'تصویربرداری', 20, 1728386223275, 1728386223275, 0);
INSERT INTO "cms"."stocks" VALUES ('ca7ed0e8-745d-4ecb-9bf1-e5a1d14ce809', 'ریه', 3, 1728386251938, 1728386251938, 0);
INSERT INTO "cms"."stocks" VALUES ('4a64d61f-c492-4554-993a-687da346ed9c', 'خون و آنکولوژی', 6, 1728386514632, 1728386514632, 0);
INSERT INTO "cms"."stocks" VALUES ('5d918d20-e5d9-4d67-9c05-6cfa691da063', 'عفونی', 3, 1728386543870, 1728386543870, 0);
INSERT INTO "cms"."stocks" VALUES ('d8549aea-b2d0-4ef8-9e64-01ecb57a32d8', 'غدد و دیابت', 4, 1728386566290, 1728386566290, 0);
INSERT INTO "cms"."stocks" VALUES ('e44ac1d5-3392-4d90-b8dc-74a889b72225', 'گوارش', 4, 1728386592248, 1728386592248, 0);
INSERT INTO "cms"."stocks" VALUES ('29fe30c5-350d-4472-8fcb-5f01fe85a8c2', 'پزشکی قانونی', 2, 1728386614368, 1728386614368, 0);
INSERT INTO "cms"."stocks" VALUES ('8c24c092-af2d-4546-b8de-154c0e209a08', 'تغذیه', 3, 1728390478175, 1728390478175, 0);
INSERT INTO "cms"."stocks" VALUES ('2b03d30e-6a8d-4aa9-b933-e0fd6b3f964d', 'ادیولوژی', 3, 1728390497711, 1728390497711, 0);
INSERT INTO "cms"."stocks" VALUES ('53c19716-e48d-414b-be34-28cd57fd7d2d', 'جراحی اورولوژی', 7, 1728390510664, 1728390510664, 0);
INSERT INTO "cms"."stocks" VALUES ('71944130-e5f9-47f9-9b1f-11206ab6b858', 'جراحی گوش و حلق و بینی', 7, 1728390537516, 1728390537516, 0);
INSERT INTO "cms"."stocks" VALUES ('95dd1174-10cc-4d39-b69a-e5fd401a32c0', 'جراحی پلاستیک', 4, 1728390563270, 1728390563270, 0);
INSERT INTO "cms"."stocks" VALUES ('157f892a-5697-4cb3-8638-ac79cb5f1a0c', 'جراحی فک و صورت', 3, 1728390610152, 1728390610152, 0);
INSERT INTO "cms"."stocks" VALUES ('f9577480-23fb-4d31-a480-4e9b50e19aa8', 'جراحی زنان و زایمان', 30, 1728390622170, 1728390622170, 0);
INSERT INTO "cms"."stocks" VALUES ('7d6a900b-c19e-40a8-8ce5-31b8e860b5f2', 'نازایی و IVF', 16, 1728390632638, 1728390632638, 0);
INSERT INTO "cms"."stocks" VALUES ('92c1fccd-8156-4f5d-881e-0bc9a0a98086', 'جراحی ارتوپدی', 12, 1728390645655, 1728390645655, 0);
INSERT INTO "cms"."stocks" VALUES ('b7d0e38a-c1fd-4a63-ab26-b45ca1670e51', 'جراحی عمومی', 12, 1728390665175, 1728390665175, 0);
INSERT INTO "cms"."stocks" VALUES ('195f2147-e278-4ac7-9bb0-eda6829fe92f', 'جراحی اطفال', 2, 1728390676651, 1728390676651, 0);
INSERT INTO "cms"."stocks" VALUES ('ee902af2-82fd-403d-ac37-da1dd4eddd6e', 'جراحی عروق', 2, 1728390688943, 1728390688943, 0);
INSERT INTO "cms"."stocks" VALUES ('461bba5b-0ce7-42fe-9f61-a73277fb476a', 'جراحی اعصاب', 6, 1728390712272, 1728390712272, 0);
INSERT INTO "cms"."stocks" VALUES ('f7a056b6-6650-41e7-96c4-e20679f55b3e', 'داخلی اعصاب', 4, 1728390699438, 1728390788461, 0);
INSERT INTO "cms"."stocks" VALUES ('0faf0001-8d99-4f8c-aada-be8fa6b61222', 'روماتولوژی', 2, 1728390811912, 1728390811912, 0);
INSERT INTO "cms"."stocks" VALUES ('6eccefc5-8b0d-4c26-8c15-3f910306f549', 'پوست و مو و لیزر', 12, 1728390821272, 1728390821272, 0);
INSERT INTO "cms"."stocks" VALUES ('12f965d1-baec-4c8b-9ef8-01bbbb379030', 'طب کار', 4, 1728390831891, 1728390831891, 0);
INSERT INTO "cms"."stocks" VALUES ('21dd0238-2b1d-4766-8662-8cef371e731a', 'روانپزشکی', 2, 1728390842743, 1728390842743, 0);
INSERT INTO "cms"."stocks" VALUES ('c711a6e3-3fbf-4dfc-b7ee-45949260ebff', 'روانشناسی', 2, 1728390852182, 1728390852182, 0);
INSERT INTO "cms"."stocks" VALUES ('051174f6-1519-4d7f-9d9e-4b8a1c117248', 'پزشکی عمومی و اورژانس', 16, 1728390863865, 1728390863865, 0);
INSERT INTO "cms"."stocks" VALUES ('db7d50ce-cb6f-40f6-994d-1bdeef50537e', 'فیزیوتراپی', 12, 1728390873709, 1728390873709, 0);
INSERT INTO "cms"."stocks" VALUES ('45bdc6c6-3e6c-4754-be8e-a59b8a257021', 'اطفال و نوزادان', 16, 1728390883233, 1728390883233, 0);
INSERT INTO "cms"."stocks" VALUES ('755b8d81-8cd9-4438-bbb4-c6cd70d2fed5', 'سوپر مارکت', 4, 1728390895363, 1728390895363, 0);
INSERT INTO "cms"."stocks" VALUES ('52e7335e-e938-41ed-bcb7-128946eb9e74', 'کلینیک خواب', 2, 1728390906702, 1728390906702, 0);
INSERT INTO "cms"."stocks" VALUES ('fcd354eb-351e-46d5-b307-1e00bb3487ba', 'کلینیک زخم', 3, 1728390919575, 1728390919575, 0);
INSERT INTO "cms"."stocks" VALUES ('568b8d54-4192-4f75-ad1e-0901e56497f0', 'داخلی کلیه و دیالیز', 6, 1728390933793, 1728390933793, 0);
INSERT INTO "cms"."stocks" VALUES ('28494a88-534b-45ac-9088-a2a01fbd3027', 'دندان پزشکی', 4, 1728390974069, 1728390974069, 0);
INSERT INTO "cms"."stocks" VALUES ('5b611553-e8f8-4da3-9251-591f893ab2d5', 'پرستاری در منزل', 3, 1728390984586, 1728390984586, 0);
INSERT INTO "cms"."stocks" VALUES ('9c6e4b89-dabe-418f-b6a5-7a9e1247b552', 'جراحی قلب', 3, 1728391011748, 1728391011748, 0);
INSERT INTO "cms"."stocks" VALUES ('776d996e-2bda-4c42-b7e2-2aac7bad9e46', 'فارموتراپی', 2, 1728391021349, 1728391021349, 0);
INSERT INTO "cms"."stocks" VALUES ('be76d9b6-d64a-4a12-9f89-62743b96716a', 'کلینیک درد', 3, 1728391032320, 1728391032320, 0);
INSERT INTO "cms"."stocks" VALUES ('bb819c89-9f34-476c-88c7-c3c4f4888178', 'کلینیک چشم پزشکی', 6, 1728391043337, 1728391043337, 0);
INSERT INTO "cms"."stocks" VALUES ('17a25722-05f6-4253-bc8e-35dfbf08f01c', 'اپتومتری', 3, 1728391052766, 1728391052766, 0);
INSERT INTO "cms"."stocks" VALUES ('44ae1482-27c8-43ad-91ac-03ec01cc33ef', 'عینک', 2, 1728391060977, 1728391060977, 0);

-- ----------------------------
-- Table structure for users
-- ----------------------------
DROP TABLE IF EXISTS "cms"."users";
CREATE TABLE "cms"."users" (
  "id" uuid NOT NULL,
  "name" varchar NOT NULL,
  "email" varchar NOT NULL,
  "role" varchar NOT NULL,
  "status" int4 NOT NULL DEFAULT 1,
  "update_date" int8 DEFAULT 0,
  "create_date" int8 NOT NULL DEFAULT 0,
  "deleted" int4 NOT NULL DEFAULT 0,
  "password" text NOT NULL
)
;
COMMENT ON COLUMN "cms"."users"."id" IS 'user id ';
COMMENT ON COLUMN "cms"."users"."name" IS 'username';
COMMENT ON COLUMN "cms"."users"."email" IS 'user email';
COMMENT ON COLUMN "cms"."users"."role" IS 'user role';
COMMENT ON COLUMN "cms"."users"."status" IS 'user is active or not ';
COMMENT ON COLUMN "cms"."users"."update_date" IS 'user update date';
COMMENT ON COLUMN "cms"."users"."create_date" IS 'user creation date';
COMMENT ON COLUMN "cms"."users"."deleted" IS 'user is deleted or not ';
COMMENT ON TABLE "cms"."users" IS 'users table ';

-- ----------------------------
-- Records of users
-- ----------------------------
INSERT INTO "cms"."users" OVERRIDING SYSTEM VALUE VALUES ('44ae1482-418f-b6a5-91ac-09e9a0a983df', 'ali', 'triton.halley@gmail.com', 'admin', 1, 1727089904836, 1727089904836, 0, '$2a$10$sjPuXyQhlUqiLTXNRi7VDO.YX4ADZiMD6n3OugZ4sySXuQiwLAE7m');






-- ----------------------------
-- Table structure for our_team_roles
-- ----------------------------
DROP TABLE IF EXISTS "cms"."our_team_roles";
CREATE TABLE "cms"."our_team_roles" (
  "id" uuid NOT NULL,
  "name" varchar NOT NULL,
  "update_date" int8 DEFAULT 0,
  "create_date" int8 NOT NULL DEFAULT 0,
  "deleted" int4 NOT NULL DEFAULT 0
);

-- ----------------------------
-- Primary Key structure for table our_team_roles
-- ----------------------------
ALTER TABLE "cms"."our_team_roles" ADD CONSTRAINT "our_team_roles_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table articles
-- ----------------------------
ALTER TABLE "cms"."articles" ADD CONSTRAINT "articles_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table attachments
-- ----------------------------
ALTER TABLE "cms"."attachments" ADD CONSTRAINT "attachments_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table categories
-- ----------------------------
ALTER TABLE "cms"."categories" ADD CONSTRAINT "categories_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table comments
-- ----------------------------
ALTER TABLE "cms"."comments" ADD CONSTRAINT "comments_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table contactus
-- ----------------------------
ALTER TABLE "cms"."contactus" ADD CONSTRAINT "contactus_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table faq
-- ----------------------------
ALTER TABLE "cms"."faq" ADD CONSTRAINT "faq_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table feedback
-- ----------------------------
ALTER TABLE "cms"."feedback" ADD CONSTRAINT "feedback_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table our_team
-- ----------------------------
ALTER TABLE "cms"."our_team" ADD CONSTRAINT "our_team_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table seo
-- ----------------------------
ALTER TABLE "cms"."seo" ADD CONSTRAINT "seo_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table stocks
-- ----------------------------
ALTER TABLE "cms"."stocks" ADD CONSTRAINT "stocks_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table users
-- ----------------------------
ALTER TABLE "cms"."users" ADD CONSTRAINT "users_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Foreign Keys structure for table articles
-- ----------------------------
ALTER TABLE "cms"."articles" ADD CONSTRAINT "articles_attachments_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "cms"."attachments" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE "cms"."articles" ADD CONSTRAINT "articles_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "cms"."categories" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE "cms"."articles" ADD CONSTRAINT "articles_seo_id_fk" FOREIGN KEY ("seo_detail_id") REFERENCES "cms"."seo" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE "cms"."articles" ADD CONSTRAINT "articles_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "cms"."users" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- ----------------------------
-- Foreign Keys structure for table categories
-- ----------------------------
ALTER TABLE "cms"."categories" ADD CONSTRAINT "categories_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "cms"."users" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- ----------------------------
-- Foreign Keys structure for table comments
-- ----------------------------
ALTER TABLE "cms"."comments" ADD CONSTRAINT "comments_articles_id_fk" FOREIGN KEY ("article_id") REFERENCES "cms"."articles" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- ----------------------------
-- Foreign Keys structure for table feedback
-- ----------------------------
ALTER TABLE "cms"."feedback" ADD CONSTRAINT "feedback_attachments_id_fk" FOREIGN KEY ("attachment_id") REFERENCES "cms"."attachments" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- ----------------------------
-- Foreign Keys structure for table our_team
-- ----------------------------
ALTER TABLE "cms"."our_team" ADD CONSTRAINT "our_team_attachment_id_fk" FOREIGN KEY ("attachment_id") REFERENCES "cms"."attachments" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
ALTER TABLE "cms"."our_team" ADD CONSTRAINT "our_team_role_id_fk" FOREIGN KEY ("role_id") REFERENCES "cms"."our_team_roles" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;


CREATE USER tritondata WITH PASSWORD 'nT7xxSnzmQ&2WGg';
GRANT ALL PRIVILEGES ON DATABASE "almahdi-database" TO tritondata;
GRANT CONNECT ON DATABASE "almahdi-database" TO tritondata;
\connect almahdi-database;

GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA cms TO tritondata;

GRANT CREATE ON SCHEMA cms TO tritondata;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO tritondata;