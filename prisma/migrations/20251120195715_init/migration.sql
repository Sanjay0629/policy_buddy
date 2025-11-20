-- CreateTable
CREATE TABLE "DocumentSimplification" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "raw_text" TEXT NOT NULL,
    "doc_type" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "key_points" TEXT NOT NULL,
    "eligibility" TEXT NOT NULL,
    "actions" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
