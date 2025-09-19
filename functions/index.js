const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

const db = admin.firestore();

/**
 * Triggered when a new food item is created.
 * If the food is user-generated, it adds a task to the moderation queue for review.
 */
exports.onFoodCreate = functions.firestore
  .document("foods/{foodId}")
  .onCreate(async (snap, context) => {
    const foodData = snap.data();
    const foodId = context.params.foodId;

    // Check if the food is user-generated and not yet approved.
    if (foodData.userGenerated && foodData.moderationStatus === "pending") {
      console.log(`New user food created: ${foodId}, adding to moderation queue.`);

      try {
        // Add a new task to the moderation queue.
        await db.collection("moderationQueue").add({
          type: "food",
          itemRef: db.collection("foods").doc(foodId),
          submittedBy: foodData.createdBy,
          submittedAt: admin.firestore.FieldValue.serverTimestamp(),
          status: "pending",
          notes: `Review new food submission: ${foodData.name.en}`,
        });
        console.log(`Successfully added food ${foodId} to moderation queue.`);
      } catch (error) {
        console.error("Error adding food to moderation queue:", error);
      }
    }
  });

/**
 * Triggered when a new meal log is created.
 * It aggregates the total calories, protein, carbs, and fat for a user on a given day.
 * This avoids costly client-side aggregations for the daily dashboard.
 */
exports.aggregateDailyMacros = functions.firestore
  .document("mealLogs/{logId}")
  .onCreate(async (snap, context) => {
    const mealLog = snap.data();
    const userId = mealLog.userId;
    const timestamp = mealLog.timestamp.toDate(); // Convert Firestore Timestamp to JS Date

    // Get the date in YYYY-MM-DD format for the document ID
    const dateStr = timestamp.toISOString().split("T")[0];
    const summaryId = `${userId}_${dateStr}`;

    const summaryRef = db.collection("dailySummaries").doc(summaryId);

    const foodSnapshot = mealLog.foodSnapshot;
    const quantity = mealLog.quantity;

    // Calculate nutrients from the logged meal
    const calories = (foodSnapshot.calories || 0) * quantity;
    const protein = (foodSnapshot.protein || 0) * quantity;
    const carbs = (foodSnapshot.carbs || 0) * quantity;
    const fat = (foodSnapshot.fat || 0) * quantity;

    try {
      await db.runTransaction(async (transaction) => {
        const summaryDoc = await transaction.get(summaryRef);

        if (!summaryDoc.exists) {
          // If the summary document doesn't exist, create it.
          transaction.set(summaryRef, {
            userId: userId,
            date: dateStr,
            totalCalories: calories,
            totalProtein: protein,
            totalCarbs: carbs,
            totalFat: fat,
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          });
        } else {
          // If it exists, atomically increment the values.
          transaction.update(summaryRef, {
            totalCalories: admin.firestore.FieldValue.increment(calories),
            totalProtein: admin.firestore.FieldValue.increment(protein),
            totalCarbs: admin.firestore.FieldValue.increment(carbs),
            totalFat: admin.firestore.FieldValue.increment(fat),
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          });
        }
      });
      console.log(`Successfully updated daily summary ${summaryId}`);
    } catch (error) {
      console.error("Error aggregating daily macros:", error);
    }
  });

/**
 * A scheduled function that could be used to send weekly summary notifications.
 * This is a placeholder to demonstrate a scheduled function.
 * It runs every Sunday at 8 PM.
 */
exports.scheduledWeeklySummary = functions.pubsub
  .schedule("every sunday 20:00")
  .onRun(async (context) => {
    console.log("Running scheduled job for weekly summaries.");
    // In a real implementation, you would:
    // 1. Query all users.
    // 2. For each user, query their mealLogs for the past week.
    // 3. Aggregate the data to create a summary.
    // 4. Send a push notification (FCM) or email with the summary.
    // This is just a placeholder log message.
    return null;
  });
