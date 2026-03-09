// Detection data storage service
class DetectionStorage {
  constructor() {
    this.storageKey = 'defectDetectionReports';
    this.reports = this.loadReports();
  }

  // Load reports from localStorage
  loadReports() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading reports:', error);
      return [];
    }
  }

  // Save reports to localStorage
  saveReports() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.reports));
    } catch (error) {
      console.error('Error saving reports:', error);
    }
  }

  // Add a new detection report
  addReport(detectionData) {
    const report = {
      id: Date.now() + Math.random(), // Unique ID
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      productType: detectionData.productType || 'Unknown Product',
      result: detectionData.result || 'Unknown Result',
      isDefect: detectionData.isDefect || false,
      confidence: detectionData.confidence || 0,
      damageScore: detectionData.damageScore || 0,
      defectTypes: detectionData.defectTypes || [],
      severity: detectionData.severity || 'none',
      analysis: detectionData.analysis || {},
      imageData: detectionData.imageData || null // Store base64 image data
    };

    this.reports.unshift(report); // Add to beginning of array
    this.saveReports();
    return report;
  }

  // Get all reports
  getAllReports() {
    return this.reports;
  }

  // Get reports by date range
  getReportsByDateRange(startDate, endDate) {
    return this.reports.filter(report => {
      const reportDate = new Date(report.timestamp);
      return reportDate >= startDate && reportDate <= endDate;
    });
  }

  // Get reports by product type
  getReportsByProductType(productType) {
    return this.reports.filter(report => 
      report.productType.toLowerCase().includes(productType.toLowerCase())
    );
  }

  // Get reports by result type
  getReportsByResult(isDefect) {
    return this.reports.filter(report => report.isDefect === isDefect);
  }

  // Get statistics
  getStatistics() {
    const total = this.reports.length;
    const defects = this.reports.filter(r => r.isDefect).length;
    const perfect = total - defects;
    const defectRate = total > 0 ? (defects / total * 100).toFixed(1) : 0;

    // Product type distribution
    const productTypes = {};
    this.reports.forEach(report => {
      productTypes[report.productType] = (productTypes[report.productType] || 0) + 1;
    });

    // Severity distribution
    const severityCounts = {};
    this.reports.forEach(report => {
      if (report.isDefect) {
        severityCounts[report.severity] = (severityCounts[report.severity] || 0) + 1;
      }
    });

    return {
      total,
      defects,
      perfect,
      defectRate,
      productTypes,
      severityCounts
    };
  }

  // Clear all reports
  clearAllReports() {
    this.reports = [];
    this.saveReports();
  }

  // Delete a specific report
  deleteReport(reportId) {
    this.reports = this.reports.filter(report => report.id !== reportId);
    this.saveReports();
  }

  // Export reports as JSON
  exportReports() {
    return JSON.stringify(this.reports, null, 2);
  }

  // Import reports from JSON
  importReports(jsonData) {
    try {
      const importedReports = JSON.parse(jsonData);
      if (Array.isArray(importedReports)) {
        this.reports = importedReports;
        this.saveReports();
        return true;
      }
    } catch (error) {
      console.error('Error importing reports:', error);
    }
    return false;
  }
}

// Create singleton instance
const detectionStorage = new DetectionStorage();

export default detectionStorage;


