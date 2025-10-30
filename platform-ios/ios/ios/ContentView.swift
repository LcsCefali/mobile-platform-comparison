import SwiftUI
import CoreLocation
import Combine

struct ContentView: View {
    @StateObject private var compass = CompassViewModel()
    
    var body: some View {
        VStack {
            Image("compass") // imagem em Assets
                .resizable()
                .scaledToFit()
                .rotationEffect(.degrees(-compass.heading))
                .frame(width: 200, height: 200)
                .animation(.easeInOut, value: compass.heading)
            
            Text("Heading: \(Int(compass.heading))°")
                .padding(.top, 20)
        }
        .onAppear {
            compass.start()
        }
    }
}

class CompassViewModel: NSObject, ObservableObject, CLLocationManagerDelegate {
    private var locationManager = CLLocationManager()
    @Published var heading: Double = 0.0
    
    func start() {
        locationManager.delegate = self
        locationManager.requestWhenInUseAuthorization()
        locationManager.startUpdatingHeading()
    }
    
    func locationManager(_ manager: CLLocationManager, didUpdateHeading newHeading: CLHeading) {
        heading = newHeading.magneticHeading
    }
}
