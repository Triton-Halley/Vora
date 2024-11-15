DROP SCHEMA IF EXISTS "cms";
CREATE SCHEMA "cms";

-- ----------------------------
-- Sequence structure for articles_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "cms"."articles_id_seq";
CREATE SEQUENCE "cms"."articles_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for attachments_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "cms"."attachments_id_seq";
CREATE SEQUENCE "cms"."attachments_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for categories_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "cms"."categories_id_seq";
CREATE SEQUENCE "cms"."categories_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for comments_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "cms"."comments_id_seq";
CREATE SEQUENCE "cms"."comments_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for faq_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "cms"."faq_id_seq";
CREATE SEQUENCE "cms"."faq_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for seo_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "cms"."seo_id_seq";
CREATE SEQUENCE "cms"."seo_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for users_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "cms"."users_id_seq";
CREATE SEQUENCE "cms"."users_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Table structure for articles
-- ----------------------------
DROP TABLE IF EXISTS "cms"."articles";
CREATE TABLE "cms"."articles" (
  "id" int4 NOT NULL GENERATED ALWAYS AS IDENTITY (
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1
),
  "title" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "cover_image_id" int4,
  "author_id" int4 NOT NULL,
  "status" int4 NOT NULL DEFAULT 0,
  "reading_time" int4,
  "content" jsonb NOT NULL,
  "tags" text COLLATE "pg_catalog"."default",
  "update_date" int8 NOT NULL,
  "create_date" int8 NOT NULL,
  "seo_detail_id" int4,
  "deleted" int4 NOT NULL DEFAULT 0,
  "category_id" int4,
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
  "id" int4 NOT NULL GENERATED ALWAYS AS IDENTITY (
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1
),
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
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (6, '565c819f-7f16-4f26-b6ef-fec1b78a70ab.jpg', 'http://localhost:8002/565c819f-7f16-4f26-b6ef-fec1b78a70ab.jpg', 'image/jpeg', 1727792874909, 1727792874909, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (7, 'a6980b5c-1e99-4050-b795-8eea955c9b37.png', 'http://localhost:8002/a6980b5c-1e99-4050-b795-8eea955c9b37.png', 'image/png', 1727792894020, 1727792894020, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (8, '78da67cb-e1a4-45d0-8dde-e49e6e84b3dd.jpg', 'http://localhost:8002/78da67cb-e1a4-45d0-8dde-e49e6e84b3dd.jpg', 'image/jpeg', 1727792994201, 1727792994201, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (9, '13d51557-3e7d-4064-afd8-27b37662f9cd.png', 'http://localhost:8002/13d51557-3e7d-4064-afd8-27b37662f9cd.png', 'image/png', 1727793280914, 1727793280914, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (10, '00e5ea2d-f0dd-4c40-956e-177e9afbe7a0.jpg', 'http://localhost:8002/00e5ea2d-f0dd-4c40-956e-177e9afbe7a0.jpg', 'image/jpeg', 1727793534216, 1727793534216, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (11, 'e5b360be-8989-4249-b1ac-0daecd023972.jpg', 'http://localhost:8002/e5b360be-8989-4249-b1ac-0daecd023972.jpg', 'image/jpeg', 1727793714690, 1727793714690, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (13, '413ef5a6-a42c-4dd8-b6f3-a2fef7e96f87.svg', 'http://localhost:8002/413ef5a6-a42c-4dd8-b6f3-a2fef7e96f87.svg', 'image/svg+xml', 1727794020500, 1727794020500, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (14, '940a2c2c-52df-460c-81c0-b7ba448ff15c.jpg', 'http://localhost:8002/940a2c2c-52df-460c-81c0-b7ba448ff15c.jpg', 'image/jpeg', 1727794128014, 1727794128014, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (15, '4b296fbc-9bb5-4479-a62a-589a247a7db1.jpg', 'http://localhost:8002/4b296fbc-9bb5-4479-a62a-589a247a7db1.jpg', 'image/jpeg', 1727794182613, 1727794182613, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (16, '8982ed9a-1308-46f4-a8eb-7d65aa1ac2fc.pdf', 'http://localhost:8002/8982ed9a-1308-46f4-a8eb-7d65aa1ac2fc.pdf', 'application/pdf', 1727799056690, 1727799056690, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (17, 'd1033c56-b9ba-45bf-9c9d-ef360145578c.pdf', 'http://localhost:8002/d1033c56-b9ba-45bf-9c9d-ef360145578c.pdf', 'application/pdf', 1727799171955, 1727799171955, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (18, 'eba46cc1-93db-4a33-b592-f23fec9e3617.jpg', 'http://localhost:8002/eba46cc1-93db-4a33-b592-f23fec9e3617.jpg', 'image/jpeg', 1727805682882, 1727805682882, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (19, '63a34124-9db7-4c6f-b5ee-cea09ba12a94.pdf', 'http://localhost:8002/63a34124-9db7-4c6f-b5ee-cea09ba12a94.pdf', 'application/pdf', 1727805842384, 1727805842384, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (20, 'af943c7f-4da2-45bf-b339-29f1057b37dd.jpg', 'http://localhost:8002/af943c7f-4da2-45bf-b339-29f1057b37dd.jpg', 'image/jpeg', 1727805936107, 1727805936107, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (21, '610a5a10-0967-4913-a31c-54ca0a96bcab.pdf', 'http://localhost:8002/610a5a10-0967-4913-a31c-54ca0a96bcab.pdf', 'application/pdf', 1727805960295, 1727805960295, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (22, '7d6367ca-2723-4e7a-86d3-d918e835863d.jpg', 'http://localhost:8002/7d6367ca-2723-4e7a-86d3-d918e835863d.jpg', 'image/jpeg', 1727806160674, 1727806160674, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (23, 'a933f87c-a58a-40a2-a043-884452a89358.svg', 'http://localhost:8002/a933f87c-a58a-40a2-a043-884452a89358.svg', 'image/svg+xml', 1727806239362, 1727806239362, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (24, 'c1291d4d-32f3-4540-8e45-59d27702755f.jpg', 'http://localhost:8002/c1291d4d-32f3-4540-8e45-59d27702755f.jpg', 'image/jpeg', 1727806346951, 1727806346951, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (25, '36d31ea5-0690-4cd3-bae6-e463a7f4470e.jpg', 'http://localhost:8002/36d31ea5-0690-4cd3-bae6-e463a7f4470e.jpg', 'image/jpeg', 1727821170221, 1727821170221, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (26, '6c0525a8-f5ba-4d94-9c42-3adf009f9f25.jpg', 'http://localhost:8002/6c0525a8-f5ba-4d94-9c42-3adf009f9f25.jpg', 'image/jpeg', 1727821239701, 1727821239701, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (28, 'cb8799ab-f0c5-49cb-acb4-252c2357e363.jpg', 'http://localhost:8002/cb8799ab-f0c5-49cb-acb4-252c2357e363.jpg', 'image/jpeg', 1727821308120, 1727821308120, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (29, '325b5e0b-0caf-496a-bd64-cba599a367a1.jpg', 'http://localhost:8002/325b5e0b-0caf-496a-bd64-cba599a367a1.jpg', 'image/jpeg', 1727821334641, 1727821334641, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (30, 'bf2b1543-8ac3-4247-9318-bb94c699d984.jpg', 'http://localhost:8002/bf2b1543-8ac3-4247-9318-bb94c699d984.jpg', 'image/jpeg', 1727950631182, 1727950631182, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (31, 'ced17485-a0a4-4818-b69f-55418578718b.jpg', 'http://localhost:8002/ced17485-a0a4-4818-b69f-55418578718b.jpg', 'image/jpeg', 1727950668452, 1727950668452, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (32, 'a9805c24-a2f7-432e-887b-62096c9a9c1a.jpg', 'http://localhost:8002/a9805c24-a2f7-432e-887b-62096c9a9c1a.jpg', 'image/jpeg', 1727971888542, 1727971888542, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (33, 'b3a2a444-789e-497f-985e-307d35310ac7.jpg', 'http://localhost:8002/b3a2a444-789e-497f-985e-307d35310ac7.jpg', 'image/jpeg', 1727972171102, 1727972171102, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (34, '852372b8-8275-4638-8729-11eb708f1b71.jpg', 'http://localhost:8002/852372b8-8275-4638-8729-11eb708f1b71.jpg', 'image/jpeg', 1727972558286, 1727972558286, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (35, '2a755e56-b742-4c1f-ac34-5a80cc1c822f.jpg', 'http://localhost:8002/2a755e56-b742-4c1f-ac34-5a80cc1c822f.jpg', 'image/jpeg', 1727972703149, 1727972703149, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (36, 'f691342a-4a3b-434f-bdbc-9ea3847c08d0.jpg', 'http://localhost:8002/f691342a-4a3b-434f-bdbc-9ea3847c08d0.jpg', 'image/jpeg', 1727972939188, 1727972939188, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (37, '6da9d810-8773-4939-b81b-7b4553d24711.jpg', 'http://localhost:8002/6da9d810-8773-4939-b81b-7b4553d24711.jpg', 'image/jpeg', 1728208209251, 1728208209251, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (38, '85335e8a-50a9-4b86-98e2-8ecc2c7f6860.png', 'http://localhost:8002/85335e8a-50a9-4b86-98e2-8ecc2c7f6860.png', 'image/png', 1728211672660, 1728211672660, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (40, 'aa09eb6a-0455-419f-b71e-37b4624933b5.png', 'http://localhost:8002/aa09eb6a-0455-419f-b71e-37b4624933b5.png', 'image/png', 1728211808411, 1728211808411, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (41, 'd58694cd-1b73-42fb-b1f0-19af65b2cfe9.jpg', 'http://localhost:8002/d58694cd-1b73-42fb-b1f0-19af65b2cfe9.jpg', 'image/jpeg', 1728216999293, 1728216999293, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (42, 'a7cfc554-6588-4621-9293-cbc3d71cd8e6.jpeg', 'http://localhost:8002/a7cfc554-6588-4621-9293-cbc3d71cd8e6.jpeg', 'image/jpeg', 1728217104134, 1728217104134, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (43, '46879f7a-b7f6-4805-a094-e1af03d49586.jpeg', 'http://localhost:8002/46879f7a-b7f6-4805-a094-e1af03d49586.jpeg', 'image/jpeg', 1728217240718, 1728217240718, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (44, '38310607-0905-403c-a3cd-be0f0c0e890f.pdf', 'http://localhost:8002/38310607-0905-403c-a3cd-be0f0c0e890f.pdf', 'application/pdf', 1728217275990, 1728217275990, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (45, '2858f3e4-32cd-4487-949f-656df8d1511f.jpeg', 'http://localhost:8002/2858f3e4-32cd-4487-949f-656df8d1511f.jpeg', 'image/jpeg', 1728217740181, 1728217740181, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (47, '46dcb5b7-e8b5-47c3-9ef8-26f2ffb9d998.jpg', 'http://localhost:8002/46dcb5b7-e8b5-47c3-9ef8-26f2ffb9d998.jpg', 'image/jpeg', 1728337580557, 1728337580557, 0, NULL);
INSERT INTO "cms"."attachments" OVERRIDING SYSTEM VALUE VALUES (48, '876f7f0b-28d8-4792-ab21-34480315ee36.jpg', 'http://localhost:8002/876f7f0b-28d8-4792-ab21-34480315ee36.jpg', 'image/jpeg', 1728406904077, 1728406904077, 0, NULL);

-- ----------------------------
-- Table structure for categories
-- ----------------------------
DROP TABLE IF EXISTS "cms"."categories";
CREATE TABLE "cms"."categories" (
  "id" int4 NOT NULL GENERATED ALWAYS AS IDENTITY (
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1
),
  "name" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "description" text COLLATE "pg_catalog"."default",
  "update_date" int8 NOT NULL,
  "create_date" int8 NOT NULL,
  "user_id" int4 NOT NULL,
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
  "id" int4 NOT NULL GENERATED ALWAYS AS IDENTITY (
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1
),
  "username" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "comment" text COLLATE "pg_catalog"."default" NOT NULL,
  "article_id" int4 NOT NULL,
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
  "id" text COLLATE "pg_catalog"."default" NOT NULL,
  "name" text COLLATE "pg_catalog"."default" NOT NULL,
  "phonenumber" varchar(11) COLLATE "pg_catalog"."default",
  "email" text COLLATE "pg_catalog"."default" NOT NULL,
  "subject" text COLLATE "pg_catalog"."default" NOT NULL,
  "message" text COLLATE "pg_catalog"."default" NOT NULL,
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
  "id" int4 NOT NULL GENERATED ALWAYS AS IDENTITY (
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1
),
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
  "id" varchar(256) COLLATE "pg_catalog"."default" NOT NULL,
  "firstname" varchar(256) COLLATE "pg_catalog"."default" NOT NULL,
  "lastname" varchar(256) COLLATE "pg_catalog"."default" NOT NULL,
  "phone" varchar(11) COLLATE "pg_catalog"."default" NOT NULL,
  "email" varchar(256) COLLATE "pg_catalog"."default",
  "message" text COLLATE "pg_catalog"."default" NOT NULL,
  "attachment_id" int4,
  "deleted" int4 NOT NULL DEFAULT 0,
  "created_date" int8 NOT NULL,
  "updated_date" int8 NOT NULL,
  "status" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "feedback_response" text COLLATE "pg_catalog"."default"
)
;
COMMENT ON COLUMN "cms"."feedback"."id" IS 'id';

-- ----------------------------
-- Records of feedback
-- ----------------------------
INSERT INTO "cms"."feedback" VALUES ('32ace0ed-01f4-4b84-b1cb-d818962b8998', 'علی', 'گشانی', '09198923619', 'triton.halley@gmail.com', 'سلام این یک پیام تست است ', 35, 0, 1727972705493, 1727972705493, 'pending', '');
INSERT INTO "cms"."feedback" VALUES ('eaa4650a-619a-4ac0-b955-0d3efef3df3c', 'علی', 'گشانی', '09121325472', 'triton.halley@gmail.com', 'این یک پیام تست است ', 36, 0, 1727972941559, 1727972941559, 'pending', '');
INSERT INTO "cms"."feedback" VALUES ('ea413cfd-d226-4fe9-80ea-afa056eaf79c', 'علی', 'گشانی', '09198923619', 'Triton.halley@outlook.com', 'سلام سایت شما خیلی خفنه کی اینو پیاده سازی کرده اش', 38, 0, 1728211679767, 1728211679767, 'pending', '');
INSERT INTO "cms"."feedback" VALUES ('2472a658-ff0e-4a7c-ae33-4159a72ceb67', 'علی', 'گشانی', '09198923619', 'Triton.halley@outlook.com', 'سلام تریتون', 40, 0, 1728211810498, 1728211810498, 'pending', '');

-- ----------------------------
-- Table structure for our_team
-- ----------------------------
DROP TABLE IF EXISTS "cms"."our_team";
CREATE TABLE "cms"."our_team" (
  "id" varchar(256) COLLATE "pg_catalog"."default" NOT NULL,
  "name" varchar(256) COLLATE "pg_catalog"."default" NOT NULL,
  "role" varchar(256) COLLATE "pg_catalog"."default" NOT NULL,
  "description" text COLLATE "pg_catalog"."default",
  "attachment_id" int4,
  "created_date" int8 NOT NULL,
  "updated_date" int8 NOT NULL,
  "deleted" int4 NOT NULL DEFAULT 0
)
;

-- ----------------------------
-- Records of our_team
-- ----------------------------
INSERT INTO "cms"."our_team" VALUES ('19656734-32f4-4e2e-8e21-ef4a8d8eaa4a', 'علی گشانی', 'توسعه دهنده نرم افزار', 'علی گشانی یه توسعه دهنده خفن که یه سیستم مدیرت محتوا ساخته آدم پشماش میریزه بعد اصلا اینو بگم کنکور داره کونش پارس', 47, 1728336551945, 1728337583672, 0);

-- ----------------------------
-- Table structure for partnership_cooperation_requests
-- ----------------------------
DROP TABLE IF EXISTS "cms"."partnership_cooperation_requests";
CREATE TABLE "cms"."partnership_cooperation_requests" (
  "id" varchar(256) COLLATE "pg_catalog"."default" NOT NULL,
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
INSERT INTO "cms"."partnership_cooperation_requests" VALUES ('9a3cb309-c6dc-4c9a-b3f2-64d6b5294a37', '{"type": "شراکت", "phone": "09107847164", "avatar": {"id": 45, "url": "http://localhost:8002/2858f3e4-32cd-4487-949f-656df8d1511f.jpeg", "type": "image/jpeg", "attribute": null, "file_name": "2858f3e4-32cd-4487-949f-656df8d1511f.jpeg", "create_date": 1728217740181, "update_date": 1728217740181}, "gender": "مرد", "lastName": "گشانی", "religion": "اسلام", "education": [{"field": "مهندسی نرم افزار", "grade": "15.5", "degree": "کارشناسی", "endYear": "1403", "university": "آزاد", "description": "", "startedYear": "1398"}], "firstName": "علی ", "fatherName": "مرادعلی", "job_record": [{"position": "کارشناس نرم افزار", "ended_year": 1403, "description": "", "company_name": "مهیمن", "started_year": 1401, "noWorkExperience": false, "termination_reason": "پیشنهاد بهتر از سایر شرکت ها"}], "nationalId": "0440895650", "nationality": "ایرانی", "birthdayDate": 1727699325000, "birthLocation": "شمیرانات", "job_information": {"type_insurance": "تامین اجتماعی", "military_person": false, "currently_employed": true, "has_insurance_history": true, "retired_or_bought_out": false, "current_hospital_staff": false, "start_availability_date": "Sat Apr 05 2025 16:00:00 GMT+0330 (Iran Standard Time)", "total_year_of_insurance": "1.5", "previous_hospital_experience": false, "willing_to_work_at_two_places": true}, "referer_persons": [{"job": "مدیر عامل", "tel": 9123321155, "relation": "دوست", "last_name": "حسین علی پور", "first_name": "سید سبحان", "workplace_name": "قرین", "type_of_acquaintance": "مستقیم", "duration_of_acquaintance": "5 سال"}], "requested_stock": {"stock_type": "1", "stock_value": 6}}', 1728217832456, 1728217832456, 0, '09107847164', '0', '');
INSERT INTO "cms"."partnership_cooperation_requests" VALUES ('93dcaee4-02f6-4ca1-b1be-af68d3bd0512', '{"type": "استخدام", "phone": "09121325472", "avatar": {"id": 25, "url": "http://localhost:8002/36d31ea5-0690-4cd3-bae6-e463a7f4470e.jpg", "type": "image/jpeg", "attribute": null, "file_name": "36d31ea5-0690-4cd3-bae6-e463a7f4470e.jpg", "create_date": 1727821170221, "update_date": 1727821170221}, "gender": "men", "skills": {"word_skill": "خیلی خوب", "excel_skill": "خوب", "arabic_skill": "خوب", "other_skills": "", "english_skill": "خوب", "computer_skill": "خیلی خوب", "powerpoint_skill": "خوب", "his_software_skill": "خیلی خوب", "english_certificate": "", "kasra_software_skill": "خوب", "didgah_software_skill": "خوب", "other_computer_skills": "", "rahkaran_sofware_skill": "متوسط", "arabic_skill_description": "", "english_skill_description": "", "other_language_description": "", "dialects_accents_description": ""}, "courses": [], "lastName": "گشانی", "religion": "Islam", "education": [{"field": "مهندسی نرم افزار", "grade": "16", "degree": "کارشناسی", "endYear": "1403", "university": "آزاد", "certificate": {"id": 26, "url": "http://localhost:8002/6c0525a8-f5ba-4d94-9c42-3adf009f9f25.jpg", "type": "image/jpeg", "attribute": null, "file_name": "6c0525a8-f5ba-4d94-9c42-3adf009f9f25.jpg", "create_date": 1727821239701, "update_date": 1727821239701}, "description": "", "startedYear": "1398"}], "firstName": "علی گشانی", "fatherName": " مرادعلی", "nationalId": "0440895650", "nationality": "iranian", "birthdayDate": 1727821159000, "birthLocation": "شمیرانات", "job_information": {"military_person": false, "currently_employed": false, "has_insurance_history": false, "retired_or_bought_out": false, "current_hospital_staff": false, "previous_hospital_experience": false, "willing_to_work_at_two_places": false}, "referer_persons": [], "request_position": [{"job_type": "پاره وقت", "plan_end": {"hasPlanEnd": true, "plan_end_code": 236514, "plan_end_date": 1729030861000, "plan_end_certificate": {"id": 27, "url": "http://localhost:8002/683a6c5a-deca-46da-9caa-c7c1d7642d11.jpg", "type": "image/jpeg", "attribute": null, "file_name": "683a6c5a-deca-46da-9caa-c7c1d7642d11.jpg", "create_date": 1727821272766, "update_date": 1727821272766}}, "job_field": "پاراکلینیک", "description": "", "job_requested": "تایپیست", "requested_salary": "100000000"}, {"job_type": "پاره وقت", "plan_end": {"hasPlanEnd": true, "plan_end_code": 213, "plan_end_date": 1727648529000, "plan_end_certificate": {"id": 29, "url": "http://localhost:8002/325b5e0b-0caf-496a-bd64-cba599a367a1.jpg", "type": "image/jpeg", "attribute": null, "file_name": "325b5e0b-0caf-496a-bd64-cba599a367a1.jpg", "create_date": 1727821334641, "update_date": 1727821334641}}, "job_field": "درمانی", "description": "", "job_requested": "سوپروایزر", "requested_salary": "1231332313131313312"}], "appearance_profile": {"height": 185, "weight": 85, "blood_type": "A+", "medications": "", "physical_status": "", "special_disease": "", "surgical_history": ""}, "personal_information": {"homeTel": 2122630164, "marital": {"status": "مجرد"}, "fatherJob": "شیسشسیشسی", "motherJob": "شسیشسیشسیشسی", "cityOfResidence": "تهران", "fatherEducation": "کارشناسی", "motherEducation": "زیر دیپلم", "residenceStatus": "منزل شخصی", "addressOfResidence": "شسیشسیشسیشسی", "militaryServiceStatus": "معافیت تحصیلی", "durationAtCurrentResidence": "10 sal"}}', 1727821432580, 1727821432580, 0, '09121325472', '1', '');
INSERT INTO "cms"."partnership_cooperation_requests" VALUES ('124659c1-8295-4da8-87c1-d7dec52a6559', '{"type": "استخدام", "phone": "09121325472", "avatar": {"id": 25, "url": "http://localhost:8002/36d31ea5-0690-4cd3-bae6-e463a7f4470e.jpg", "type": "image/jpeg", "attribute": null, "file_name": "36d31ea5-0690-4cd3-bae6-e463a7f4470e.jpg", "create_date": 1727821170221, "update_date": 1727821170221}, "gender": "men", "skills": {"word_skill": "خیلی خوب", "excel_skill": "خوب", "arabic_skill": "خوب", "other_skills": "", "english_skill": "خوب", "computer_skill": "خیلی خوب", "powerpoint_skill": "خوب", "his_software_skill": "خیلی خوب", "english_certificate": "", "kasra_software_skill": "خوب", "didgah_software_skill": "خوب", "other_computer_skills": "", "rahkaran_sofware_skill": "متوسط", "arabic_skill_description": "", "english_skill_description": "", "other_language_description": "", "dialects_accents_description": ""}, "courses": [], "lastName": "گشانی", "religion": "Islam", "education": [{"field": "مهندسی نرم افزار", "grade": "16", "degree": "کارشناسی", "endYear": "1403", "university": "آزاد", "certificate": {"id": 26, "url": "http://localhost:8002/6c0525a8-f5ba-4d94-9c42-3adf009f9f25.jpg", "type": "image/jpeg", "attribute": null, "file_name": "6c0525a8-f5ba-4d94-9c42-3adf009f9f25.jpg", "create_date": 1727821239701, "update_date": 1727821239701}, "description": "", "startedYear": "1398"}], "firstName": "علی گشانی", "fatherName": " مرادعلی", "nationalId": "0440895650", "nationality": "iranian", "birthdayDate": 1727821159000, "birthLocation": "شمیرانات", "job_information": {"military_person": false, "currently_employed": false, "has_insurance_history": false, "retired_or_bought_out": false, "current_hospital_staff": false, "previous_hospital_experience": false, "willing_to_work_at_two_places": false}, "referer_persons": [], "request_position": [{"job_type": "پاره وقت", "plan_end": {"hasPlanEnd": true, "plan_end_code": 236514, "plan_end_date": 1729030861000, "plan_end_certificate": {"id": 27, "url": "http://localhost:8002/683a6c5a-deca-46da-9caa-c7c1d7642d11.jpg", "type": "image/jpeg", "attribute": null, "file_name": "683a6c5a-deca-46da-9caa-c7c1d7642d11.jpg", "create_date": 1727821272766, "update_date": 1727821272766}}, "job_field": "پاراکلینیک", "description": "", "job_requested": "تایپیست", "requested_salary": "100000000"}, {"job_type": "پاره وقت", "plan_end": {"hasPlanEnd": true, "plan_end_code": 213, "plan_end_date": 1727648529000, "plan_end_certificate": {"id": 29, "url": "http://localhost:8002/325b5e0b-0caf-496a-bd64-cba599a367a1.jpg", "type": "image/jpeg", "attribute": null, "file_name": "325b5e0b-0caf-496a-bd64-cba599a367a1.jpg", "create_date": 1727821334641, "update_date": 1727821334641}}, "job_field": "درمانی", "description": "", "job_requested": "سوپروایزر", "requested_salary": "1231332313131313312"}], "appearance_profile": {"height": 185, "weight": 85, "blood_type": "A+", "medications": "", "physical_status": "", "special_disease": "", "surgical_history": ""}, "personal_information": {"homeTel": 2122630164, "marital": {"status": "مجرد"}, "fatherJob": "شیسشسیشسی", "motherJob": "شسیشسیشسیشسی", "cityOfResidence": "تهران", "fatherEducation": "کارشناسی", "motherEducation": "زیر دیپلم", "residenceStatus": "منزل شخصی", "addressOfResidence": "شسیشسیشسیشسی", "militaryServiceStatus": "معافیت تحصیلی", "durationAtCurrentResidence": "10 sal"}}', 1727821432580, 1727821432580, 0, '09121325472', '2', '');
INSERT INTO "cms"."partnership_cooperation_requests" VALUES ('143b60ca-c21e-43f7-ac26-86d2457dd0ad', '{"type": "شراکت", "phone": "09107847164", "avatar": {"id": 20, "url": "http://localhost:8002/af943c7f-4da2-45bf-b339-29f1057b37dd.jpg", "type": "image/jpeg", "attribute": null, "file_name": "af943c7f-4da2-45bf-b339-29f1057b37dd.jpg", "create_date": 1727805936107, "update_date": 1727805936107}, "gender": "men", "lastName": "گشانی", "religion": "Islam", "education": [{"field": "مهندسی نرم افزار", "grade": "16", "degree": "کارشناسی", "endYear": "1403", "university": "آزاد", "certificate": {"id": 21, "url": "http://localhost:8002/610a5a10-0967-4913-a31c-54ca0a96bcab.pdf", "type": "application/pdf", "attribute": null, "file_name": "610a5a10-0967-4913-a31c-54ca0a96bcab.pdf", "create_date": 1727805960295, "update_date": 1727805960295}, "description": "", "startedYear": "1398"}], "firstName": "علی", "fatherName": "مرادعلی", "nationalId": "0440895650", "nationality": "iranian", "birthdayDate": 1727892323000, "birthLocation": "شمیرانات", "job_information": {"type_insurance": "تامین اجتماعی", "military_person": false, "currently_employed": true, "has_insurance_history": true, "retired_or_bought_out": false, "current_hospital_staff": false, "start_availability_date": "Fri Oct 18 2024 21:36:29 GMT+0330 (Iran Standard Time)", "total_year_of_insurance": 1, "previous_hospital_experience": false, "willing_to_work_at_two_places": true}, "referer_persons": [], "requested_stock": {"stock_type": "1", "stock_value": 6}}', 1727806067788, 1727806067788, 0, '09107847164', '0', '');
INSERT INTO "cms"."partnership_cooperation_requests" VALUES ('1cacbc97-165a-4bff-965e-393dbf6d1231', '{"type": "استخدام", "phone": "09121325472", "avatar": {"id": 25, "url": "http://localhost:8002/36d31ea5-0690-4cd3-bae6-e463a7f4470e.jpg", "type": "image/jpeg", "attribute": null, "file_name": "36d31ea5-0690-4cd3-bae6-e463a7f4470e.jpg", "create_date": 1727821170221, "update_date": 1727821170221}, "gender": "men", "skills": {"word_skill": "خیلی خوب", "excel_skill": "خوب", "arabic_skill": "خوب", "other_skills": "", "english_skill": "خوب", "computer_skill": "خیلی خوب", "powerpoint_skill": "خوب", "his_software_skill": "خیلی خوب", "english_certificate": "", "kasra_software_skill": "خوب", "didgah_software_skill": "خوب", "other_computer_skills": "", "rahkaran_sofware_skill": "متوسط", "arabic_skill_description": "", "english_skill_description": "", "other_language_description": "", "dialects_accents_description": ""}, "courses": [], "lastName": "گشانی", "religion": "Islam", "education": [{"field": "مهندسی نرم افزار", "grade": "16", "degree": "کارشناسی", "endYear": "1403", "university": "آزاد", "certificate": {"id": 26, "url": "http://localhost:8002/6c0525a8-f5ba-4d94-9c42-3adf009f9f25.jpg", "type": "image/jpeg", "attribute": null, "file_name": "6c0525a8-f5ba-4d94-9c42-3adf009f9f25.jpg", "create_date": 1727821239701, "update_date": 1727821239701}, "description": "", "startedYear": "1398"}], "firstName": "علی گشانی", "fatherName": " مرادعلی", "nationalId": "0440895650", "nationality": "iranian", "birthdayDate": 1727821159000, "birthLocation": "شمیرانات", "job_information": {"military_person": false, "currently_employed": false, "has_insurance_history": false, "retired_or_bought_out": false, "current_hospital_staff": false, "previous_hospital_experience": false, "willing_to_work_at_two_places": false}, "referer_persons": [], "request_position": [{"job_type": "پاره وقت", "plan_end": {"hasPlanEnd": true, "plan_end_code": 236514, "plan_end_date": 1729030861000, "plan_end_certificate": {"id": 27, "url": "http://localhost:8002/683a6c5a-deca-46da-9caa-c7c1d7642d11.jpg", "type": "image/jpeg", "attribute": null, "file_name": "683a6c5a-deca-46da-9caa-c7c1d7642d11.jpg", "create_date": 1727821272766, "update_date": 1727821272766}}, "job_field": "پاراکلینیک", "description": "", "job_requested": "تایپیست", "requested_salary": "100000000"}, {"job_type": "پاره وقت", "plan_end": {"hasPlanEnd": true, "plan_end_code": 213, "plan_end_date": 1727648529000, "plan_end_certificate": {"id": 29, "url": "http://localhost:8002/325b5e0b-0caf-496a-bd64-cba599a367a1.jpg", "type": "image/jpeg", "attribute": null, "file_name": "325b5e0b-0caf-496a-bd64-cba599a367a1.jpg", "create_date": 1727821334641, "update_date": 1727821334641}}, "job_field": "درمانی", "description": "", "job_requested": "سوپروایزر", "requested_salary": "1231332313131313312"}], "appearance_profile": {"height": 185, "weight": 85, "blood_type": "A+", "medications": "", "physical_status": "", "special_disease": "", "surgical_history": ""}, "personal_information": {"homeTel": 2122630164, "marital": {"status": "مجرد"}, "fatherJob": "شیسشسیشسی", "motherJob": "شسیشسیشسیشسی", "cityOfResidence": "تهران", "fatherEducation": "کارشناسی", "motherEducation": "زیر دیپلم", "residenceStatus": "منزل شخصی", "addressOfResidence": "شسیشسیشسیشسی", "militaryServiceStatus": "معافیت تحصیلی", "durationAtCurrentResidence": "10 sal"}}', 1727821432580, 1727821432580, 0, '09121325472', '1', '');
INSERT INTO "cms"."partnership_cooperation_requests" VALUES ('f7dc47c3-0a51-4c1c-81fe-4869d72f2745', '{"type": "استخدام", "phone": "09121325472", "avatar": {"id": 25, "url": "http://localhost:8002/36d31ea5-0690-4cd3-bae6-e463a7f4470e.jpg", "type": "image/jpeg", "attribute": null, "file_name": "36d31ea5-0690-4cd3-bae6-e463a7f4470e.jpg", "create_date": 1727821170221, "update_date": 1727821170221}, "gender": "men", "skills": {"word_skill": "خیلی خوب", "excel_skill": "خوب", "arabic_skill": "خوب", "other_skills": "", "english_skill": "خوب", "computer_skill": "خیلی خوب", "powerpoint_skill": "خوب", "his_software_skill": "خیلی خوب", "english_certificate": "", "kasra_software_skill": "خوب", "didgah_software_skill": "خوب", "other_computer_skills": "", "rahkaran_sofware_skill": "متوسط", "arabic_skill_description": "", "english_skill_description": "", "other_language_description": "", "dialects_accents_description": ""}, "courses": [], "lastName": "گشانی", "religion": "Islam", "education": [{"field": "مهندسی نرم افزار", "grade": "16", "degree": "کارشناسی", "endYear": "1403", "university": "آزاد", "certificate": {"id": 26, "url": "http://localhost:8002/6c0525a8-f5ba-4d94-9c42-3adf009f9f25.jpg", "type": "image/jpeg", "attribute": null, "file_name": "6c0525a8-f5ba-4d94-9c42-3adf009f9f25.jpg", "create_date": 1727821239701, "update_date": 1727821239701}, "description": "", "startedYear": "1398"}], "firstName": "علی گشانی", "fatherName": " مرادعلی", "nationalId": "0440895650", "nationality": "iranian", "birthdayDate": 1727821159000, "birthLocation": "شمیرانات", "job_information": {"military_person": false, "currently_employed": false, "has_insurance_history": false, "retired_or_bought_out": false, "current_hospital_staff": false, "previous_hospital_experience": false, "willing_to_work_at_two_places": false}, "referer_persons": [], "request_position": [{"job_type": "پاره وقت", "plan_end": {"hasPlanEnd": true, "plan_end_code": 236514, "plan_end_date": 1729030861000, "plan_end_certificate": {"id": 27, "url": "http://localhost:8002/683a6c5a-deca-46da-9caa-c7c1d7642d11.jpg", "type": "image/jpeg", "attribute": null, "file_name": "683a6c5a-deca-46da-9caa-c7c1d7642d11.jpg", "create_date": 1727821272766, "update_date": 1727821272766}}, "job_field": "پاراکلینیک", "description": "", "job_requested": "تایپیست", "requested_salary": "100000000"}, {"job_type": "پاره وقت", "plan_end": {"hasPlanEnd": true, "plan_end_code": 213, "plan_end_date": 1727648529000, "plan_end_certificate": {"id": 29, "url": "http://localhost:8002/325b5e0b-0caf-496a-bd64-cba599a367a1.jpg", "type": "image/jpeg", "attribute": null, "file_name": "325b5e0b-0caf-496a-bd64-cba599a367a1.jpg", "create_date": 1727821334641, "update_date": 1727821334641}}, "job_field": "درمانی", "description": "", "job_requested": "سوپروایزر", "requested_salary": "1231332313131313312"}], "appearance_profile": {"height": 185, "weight": 85, "blood_type": "A+", "medications": "", "physical_status": "", "special_disease": "", "surgical_history": ""}, "personal_information": {"homeTel": 2122630164, "marital": {"status": "مجرد"}, "fatherJob": "شیسشسیشسی", "motherJob": "شسیشسیشسیشسی", "cityOfResidence": "تهران", "fatherEducation": "کارشناسی", "motherEducation": "زیر دیپلم", "residenceStatus": "منزل شخصی", "addressOfResidence": "شسیشسیشسیشسی", "militaryServiceStatus": "معافیت تحصیلی", "durationAtCurrentResidence": "10 sal"}}', 1727821432580, 1727821432580, 0, '09121325472', '1', '');
INSERT INTO "cms"."partnership_cooperation_requests" VALUES ('4174e596-dbff-41fb-bf44-da59b01f3132', '{"type": "شراکت", "phone": "09107847164", "avatar": {"id": 45, "url": "http://localhost:8002/2858f3e4-32cd-4487-949f-656df8d1511f.jpeg", "type": "image/jpeg", "attribute": null, "file_name": "2858f3e4-32cd-4487-949f-656df8d1511f.jpeg", "create_date": 1728217740181, "update_date": 1728217740181}, "gender": "مرد", "lastName": "گشانی", "religion": "اسلام", "education": [{"field": "مهندسی نرم افزار", "grade": "15.5", "degree": "کارشناسی", "endYear": "1403", "university": "آزاد", "description": "", "startedYear": "1398"}], "firstName": "علی ", "fatherName": "مرادعلی", "job_record": [{"position": "کارشناس نرم افزار", "ended_year": 1403, "description": "", "company_name": "مهیمن", "started_year": 1401, "noWorkExperience": false, "termination_reason": "پیشنهاد بهتر از سایر شرکت ها"}], "nationalId": "0440895650", "nationality": "ایرانی", "birthdayDate": 1727699325000, "birthLocation": "شمیرانات", "job_information": {"type_insurance": "تامین اجتماعی", "military_person": false, "currently_employed": true, "has_insurance_history": true, "retired_or_bought_out": false, "current_hospital_staff": false, "start_availability_date": "Sat Apr 05 2025 16:00:00 GMT+0330 (Iran Standard Time)", "total_year_of_insurance": "1.5", "previous_hospital_experience": false, "willing_to_work_at_two_places": true}, "referer_persons": [{"job": "مدیر عامل", "tel": 9123321155, "relation": "دوست", "last_name": "حسین علی پور", "first_name": "سید سبحان", "workplace_name": "قرین", "type_of_acquaintance": "مستقیم", "duration_of_acquaintance": "5 سال"}], "requested_stock": {"stock_type": "1", "stock_value": 6}}', 1728217832456, 1728217832456, 0, '09107847164', '0', '');
INSERT INTO "cms"."partnership_cooperation_requests" VALUES ('0a4849ae-675a-492d-b2ca-3e6371190e04', '{"type": "شراکت", "phone": "09107847164", "avatar": {"id": 20, "url": "http://localhost:8002/af943c7f-4da2-45bf-b339-29f1057b37dd.jpg", "type": "image/jpeg", "attribute": null, "file_name": "af943c7f-4da2-45bf-b339-29f1057b37dd.jpg", "create_date": 1727805936107, "update_date": 1727805936107}, "gender": "men", "lastName": "گشانی", "religion": "Islam", "education": [{"field": "مهندسی نرم افزار", "grade": "16", "degree": "کارشناسی", "endYear": "1403", "university": "آزاد", "certificate": {"id": 21, "url": "http://localhost:8002/610a5a10-0967-4913-a31c-54ca0a96bcab.pdf", "type": "application/pdf", "attribute": null, "file_name": "610a5a10-0967-4913-a31c-54ca0a96bcab.pdf", "create_date": 1727805960295, "update_date": 1727805960295}, "description": "", "startedYear": "1398"}], "firstName": "علی", "fatherName": "مرادعلی", "nationalId": "0440895650", "nationality": "iranian", "birthdayDate": 1727892323000, "birthLocation": "شمیرانات", "job_information": {"type_insurance": "تامین اجتماعی", "military_person": false, "currently_employed": true, "has_insurance_history": true, "retired_or_bought_out": false, "current_hospital_staff": false, "start_availability_date": "Fri Oct 18 2024 21:36:29 GMT+0330 (Iran Standard Time)", "total_year_of_insurance": 1, "previous_hospital_experience": false, "willing_to_work_at_two_places": true}, "referer_persons": [], "requested_stock": {"stock_type": "1", "stock_value": 6}}', 1727806067787, 1727806067787, 0, '09107847164', '2', '');
INSERT INTO "cms"."partnership_cooperation_requests" VALUES ('5e715852-5356-4711-81bb-c4b9753ff3b4', '{"type": "شراکت", "phone": "09121325472", "avatar": {"id": 48, "url": "http://localhost:8002/876f7f0b-28d8-4792-ab21-34480315ee36.jpg", "type": "image/jpeg", "attribute": null, "file_name": "876f7f0b-28d8-4792-ab21-34480315ee36.jpg", "create_date": 1728406904077, "update_date": 1728406904077}, "gender": "مرد", "lastName": "گشانی", "religion": "اسلام", "education": [{"field": "مهندسی نرم افزار", "grade": "16", "degree": "کارشناسی", "endYear": "1403", "university": "آزاد", "description": "", "startedYear": "1398"}], "firstName": "علی گشانی", "fatherName": " مرادعلی", "nationalId": "0440895650", "nationality": "ایرانی", "birthdayDate": 1727715692000, "birthLocation": "شمیرانات", "job_information": {"military_person": false, "currently_employed": false, "has_insurance_history": false, "retired_or_bought_out": false, "current_hospital_staff": false, "start_availability_date": "Mon Oct 07 2024 20:33:47 GMT+0330 (Iran Standard Time)", "previous_hospital_experience": false, "willing_to_work_at_two_places": false}, "referer_persons": [], "requested_stock": {"stock_type": "کلینیک چشم پزشکی", "stock_value": 5}}', 1728407040133, 1728407040133, 0, '09121325472', '0', '');
INSERT INTO "cms"."partnership_cooperation_requests" VALUES ('b908756f-f83f-424e-b185-60d543cf9d24', '{"type": "شراکت", "phone": "09121325472", "avatar": {"id": 48, "url": "http://localhost:8002/876f7f0b-28d8-4792-ab21-34480315ee36.jpg", "type": "image/jpeg", "attribute": null, "file_name": "876f7f0b-28d8-4792-ab21-34480315ee36.jpg", "create_date": 1728406904077, "update_date": 1728406904077}, "gender": "مرد", "lastName": "گشانی", "religion": "اسلام", "education": [{"field": "مهندسی نرم افزار", "grade": "16", "degree": "کارشناسی", "endYear": "1403", "university": "آزاد", "description": "", "startedYear": "1398"}], "firstName": "علی گشانی", "fatherName": " مرادعلی", "nationalId": "0440895650", "nationality": "ایرانی", "birthdayDate": 1727715692000, "birthLocation": "شمیرانات", "job_information": {"military_person": false, "currently_employed": false, "has_insurance_history": false, "retired_or_bought_out": false, "current_hospital_staff": false, "start_availability_date": "Mon Oct 07 2024 20:33:47 GMT+0330 (Iran Standard Time)", "previous_hospital_experience": false, "willing_to_work_at_two_places": false}, "referer_persons": [], "requested_stock": {"stock_type": "کلینیک چشم پزشکی", "stock_value": 5}}', 1728407040132, 1728407040132, 0, '09121325472', '0', '');

-- ----------------------------
-- Table structure for seo
-- ----------------------------
DROP TABLE IF EXISTS "cms"."seo";
CREATE TABLE "cms"."seo" (
  "id" int4 NOT NULL GENERATED ALWAYS AS IDENTITY (
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1
),
  "open_graph" varchar COLLATE "pg_catalog"."default",
  "meta_data" int4
)
;
COMMENT ON COLUMN "cms"."seo"."id" IS 'id of seo';
COMMENT ON COLUMN "cms"."seo"."open_graph" IS 'open_graph detail ';
COMMENT ON COLUMN "cms"."seo"."meta_data" IS 'meta_data detail';
COMMENT ON TABLE "cms"."seo" IS 'article SEO';

-- ----------------------------
-- Records of seo
-- ----------------------------

-- ----------------------------
-- Table structure for stocks
-- ----------------------------
DROP TABLE IF EXISTS "cms"."stocks";
CREATE TABLE "cms"."stocks" (
  "id" varchar(256) COLLATE "pg_catalog"."default" NOT NULL,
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
  "id" int4 NOT NULL GENERATED ALWAYS AS IDENTITY (
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1
),
  "name" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "email" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "role" varchar COLLATE "pg_catalog"."default" NOT NULL,
  "status" int4 NOT NULL DEFAULT 1,
  "update_date" int8 DEFAULT 0,
  "create_date" int8 NOT NULL DEFAULT 0,
  "deleted" int4 NOT NULL DEFAULT 0,
  "password" text COLLATE "pg_catalog"."default" NOT NULL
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
INSERT INTO "cms"."users" OVERRIDING SYSTEM VALUE VALUES (1, 'ali', 'triton.halley@gmail.com', 'admin', 1, 1727089904836, 1727089904836, 0, '$2a$10$sjPuXyQhlUqiLTXNRi7VDO.YX4ADZiMD6n3OugZ4sySXuQiwLAE7m');

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "cms"."articles_id_seq"
OWNED BY "cms"."articles"."id";
SELECT setval('"cms"."articles_id_seq"', 1, false);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "cms"."attachments_id_seq"
OWNED BY "cms"."attachments"."id";
SELECT setval('"cms"."attachments_id_seq"', 48, true);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "cms"."categories_id_seq"
OWNED BY "cms"."categories"."id";
SELECT setval('"cms"."categories_id_seq"', 1, false);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "cms"."comments_id_seq"
OWNED BY "cms"."comments"."id";
SELECT setval('"cms"."comments_id_seq"', 1, false);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "cms"."faq_id_seq"
OWNED BY "cms"."faq"."id";
SELECT setval('"cms"."faq_id_seq"', 1, false);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "cms"."seo_id_seq"
OWNED BY "cms"."seo"."id";
SELECT setval('"cms"."seo_id_seq"', 1, false);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "cms"."users_id_seq"
OWNED BY "cms"."users"."id";
SELECT setval('"cms"."users_id_seq"', 1, true);

-- ----------------------------
-- Auto increment value for articles
-- ----------------------------
SELECT setval('"cms"."articles_id_seq"', 1, false);

-- ----------------------------
-- Primary Key structure for table articles
-- ----------------------------
ALTER TABLE "cms"."articles" ADD CONSTRAINT "articles_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Auto increment value for attachments
-- ----------------------------
SELECT setval('"cms"."attachments_id_seq"', 48, true);

-- ----------------------------
-- Primary Key structure for table attachments
-- ----------------------------
ALTER TABLE "cms"."attachments" ADD CONSTRAINT "attachments_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Auto increment value for categories
-- ----------------------------
SELECT setval('"cms"."categories_id_seq"', 1, false);

-- ----------------------------
-- Primary Key structure for table categories
-- ----------------------------
ALTER TABLE "cms"."categories" ADD CONSTRAINT "categories_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Auto increment value for comments
-- ----------------------------
SELECT setval('"cms"."comments_id_seq"', 1, false);

-- ----------------------------
-- Primary Key structure for table comments
-- ----------------------------
ALTER TABLE "cms"."comments" ADD CONSTRAINT "comments_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table contactus
-- ----------------------------
ALTER TABLE "cms"."contactus" ADD CONSTRAINT "contactus_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Auto increment value for faq
-- ----------------------------
SELECT setval('"cms"."faq_id_seq"', 1, false);

-- ----------------------------
-- Primary Key structure for table faq
-- ----------------------------
ALTER TABLE "cms"."faq" ADD CONSTRAINT "faq_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table feedback
-- ----------------------------
ALTER TABLE "cms"."feedback" ADD CONSTRAINT "id" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table our_team
-- ----------------------------
ALTER TABLE "cms"."our_team" ADD CONSTRAINT "our_team_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Auto increment value for seo
-- ----------------------------
SELECT setval('"cms"."seo_id_seq"', 1, false);

-- ----------------------------
-- Primary Key structure for table seo
-- ----------------------------
ALTER TABLE "cms"."seo" ADD CONSTRAINT "seo_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table stocks
-- ----------------------------
ALTER TABLE "cms"."stocks" ADD CONSTRAINT "stocks_pk" PRIMARY KEY ("id");

-- ----------------------------
-- Auto increment value for users
-- ----------------------------
SELECT setval('"cms"."users_id_seq"', 1, true);

-- ----------------------------
-- Primary Key structure for table users
-- ----------------------------
ALTER TABLE "cms"."users" ADD CONSTRAINT "users_pk" PRIMARY KEY ("id");
COMMENT ON CONSTRAINT "users_pk" ON "cms"."users" IS 'primary key';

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
ALTER TABLE "cms"."our_team" ADD CONSTRAINT "a" FOREIGN KEY ("attachment_id") REFERENCES "cms"."attachments" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;


CREATE USER tritondata WITH PASSWORD 'nT7xxSnzmQ&2WGg';
GRANT ALL PRIVILEGES ON DATABASE "almahdi-database" TO tritondata;
GRANT CONNECT ON DATABASE "almahdi-database" TO tritondata;
\connect almahdi-database;

GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA cms TO tritondata;

GRANT CREATE ON SCHEMA cms TO tritondata;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO tritondata;