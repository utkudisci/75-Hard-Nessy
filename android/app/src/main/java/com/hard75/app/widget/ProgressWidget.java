package com.hard75.app.widget;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.SharedPreferences;
import android.widget.RemoteViews;

import com.hard75.app.R;

public class ProgressWidget extends AppWidgetProvider {

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
    }

    static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_progress);
        
        // Get data from SharedPreferences
        SharedPreferences prefs = context.getSharedPreferences("75HardData", Context.MODE_PRIVATE);
        int currentDay = prefs.getInt("currentDay", 1);
        int completedTasks = prefs.getInt("completedTasks", 0);
        int streak = prefs.getInt("streak", 0);
        
        // Update views
        views.setTextViewText(R.id.widget_day, String.valueOf(currentDay));
        views.setTextViewText(R.id.widget_progress, completedTasks + "/6");
        views.setTextViewText(R.id.widget_streak, streak + " 🔥");
        
        // Update progress bar
        views.setProgressBar(R.id.widget_progress_bar, 6, completedTasks, false);
        
        // Update task indicators
        int[] taskIds = {R.id.task1, R.id.task2, R.id.task3, R.id.task4, R.id.task5, R.id.task6};
        for (int i = 0; i < 6; i++) {
            boolean isDone = prefs.getBoolean("task_" + i, false);
            views.setInt(taskIds[i], "setBackgroundResource", 
                isDone ? R.drawable.widget_task_done : R.drawable.widget_task_pending);
        }
        
        appWidgetManager.updateAppWidget(appWidgetId, views);
    }

    @Override
    public void onEnabled(Context context) {
        // First widget created
    }

    @Override
    public void onDisabled(Context context) {
        // Last widget removed
    }
}
