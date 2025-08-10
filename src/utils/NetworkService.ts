export class NetworkService {
  static async checkConnectivity(): Promise<boolean> {
    try {
      // Simple fetch test to check connectivity
      await fetch('https://www.google.com', {
        method: 'HEAD',
        mode: 'no-cors',
      });
      return true;
    } catch (error) {
      console.log('❌ No internet connectivity detected');
      return false;
    }
  }

  static async isServerReachable(url: string): Promise<boolean> {
    try {
      await fetch(url, {
        method: 'HEAD',
        mode: 'no-cors',
      });
      return true;
    } catch (error) {
      console.log('❌ Server not reachable:', url);
      return false;
    }
  }

  static async testAPIConnectivity(baseUrl: string): Promise<boolean> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      
      const response = await fetch(`${baseUrl}/health`, {
        method: 'GET',
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      return response.ok;
    } catch (error) {
      console.log('❌ API server not responding');
      return false;
    }
  }
}
