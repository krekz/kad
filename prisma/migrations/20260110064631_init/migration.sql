-- CreateTable
CREATE TABLE "user" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "emailVerified" BOOLEAN NOT NULL,
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "role" TEXT,
    "banned" BOOLEAN DEFAULT false,
    "banReason" TEXT,
    "banExpires" TIMESTAMP(3),

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "session" (
    "id" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "token" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,
    "impersonatedBy" TEXT,

    CONSTRAINT "session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "account" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "password" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "verification" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "verification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "card" (
    "id" TEXT NOT NULL,
    "pakej" TEXT NOT NULL DEFAULT 'basic',
    "namaPengantinLelaki" TEXT NOT NULL,
    "namaIbuLelaki" TEXT NOT NULL,
    "namaAyahLelaki" TEXT NOT NULL,
    "namaPengantinPerempuan" TEXT NOT NULL,
    "namaIbuPerempuan" TEXT NOT NULL,
    "namaAyahPerempuan" TEXT NOT NULL,
    "namaComboPasangan" TEXT NOT NULL,
    "tarikh" TIMESTAMP(3) NOT NULL,
    "dateChangeCount" INTEGER NOT NULL DEFAULT 0,
    "alamatLokasi" TEXT NOT NULL,
    "lokasi" TEXT NOT NULL,
    "masa" TEXT NOT NULL,
    "linkGmap" TEXT,
    "namaBank" TEXT NOT NULL,
    "namaPenerimaAkaun" TEXT NOT NULL,
    "noAkaunBank" TEXT NOT NULL,
    "qrCode" TEXT,
    "ucapanAluan" TEXT NOT NULL,
    "doa" TEXT NOT NULL,
    "rsvp" BOOLEAN NOT NULL DEFAULT false,
    "songId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,
    "cardDesignId" TEXT,
    "fontUtama" TEXT NOT NULL,
    "warnaFontUtama" TEXT NOT NULL,
    "fontSekunder" TEXT NOT NULL,
    "warnaFontSekunder" TEXT NOT NULL,
    "warnaCountdown" TEXT NOT NULL DEFAULT '#000000',

    CONSTRAINT "card_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "card_image" (
    "id" TEXT NOT NULL,
    "cardId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "card_image_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "card_design" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "category" TEXT NOT NULL DEFAULT 'wedding',
    "tags" TEXT NOT NULL DEFAULT 'none',
    "style" TEXT NOT NULL DEFAULT 'elegant',
    "thumbnailUrl" TEXT,
    "thumbnailKey" TEXT,
    "backgroundFrontUrl" TEXT NOT NULL,
    "backgroundFrontKey" TEXT NOT NULL,
    "contentBackgroundUrl" TEXT NOT NULL,
    "contentBackgroundKey" TEXT NOT NULL,
    "cornerTopLeftUrl" TEXT,
    "cornerTopLeftKey" TEXT,
    "cornerTopRightUrl" TEXT,
    "cornerTopRightKey" TEXT,
    "cornerBottomLeftUrl" TEXT,
    "cornerBottomLeftKey" TEXT,
    "cornerBottomRightUrl" TEXT,
    "cornerBottomRightKey" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "card_design_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "program" (
    "id" TEXT NOT NULL,
    "masa" TEXT NOT NULL,
    "acara" TEXT NOT NULL,
    "cardId" TEXT NOT NULL,

    CONSTRAINT "program_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contact" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "nombor" TEXT NOT NULL,
    "cardId" TEXT NOT NULL,

    CONSTRAINT "contact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rsvp" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "bilangan" INTEGER NOT NULL DEFAULT 1,
    "status" TEXT NOT NULL DEFAULT 'hadir',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "cardId" TEXT NOT NULL,

    CONSTRAINT "rsvp_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "song" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "song_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "session_token_key" ON "session"("token");

-- CreateIndex
CREATE INDEX "card_cardDesignId_idx" ON "card"("cardDesignId");

-- CreateIndex
CREATE INDEX "card_songId_idx" ON "card"("songId");

-- CreateIndex
CREATE UNIQUE INDEX "card_image_cardId_key_key" ON "card_image"("cardId", "key");

-- CreateIndex
CREATE UNIQUE INDEX "song_key_key" ON "song"("key");

-- AddForeignKey
ALTER TABLE "session" ADD CONSTRAINT "session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "account" ADD CONSTRAINT "account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "card" ADD CONSTRAINT "card_songId_fkey" FOREIGN KEY ("songId") REFERENCES "song"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "card" ADD CONSTRAINT "card_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "card" ADD CONSTRAINT "card_cardDesignId_fkey" FOREIGN KEY ("cardDesignId") REFERENCES "card_design"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "card_image" ADD CONSTRAINT "card_image_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "card"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "program" ADD CONSTRAINT "program_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "card"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "contact" ADD CONSTRAINT "contact_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "card"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rsvp" ADD CONSTRAINT "rsvp_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "card"("id") ON DELETE CASCADE ON UPDATE CASCADE;
