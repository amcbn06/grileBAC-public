#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("efic.in");

int main()
{
    long long b, e, m, a, c;
    fin >> b >> e >> m >> a >> c;       // b^e mod m (e <= 1000000, m <= 1000000000), cmmdc(a, c)

    long long r = 1, inm = 0;           // metoda naiva: e inmultiri
    for (long long i = 0; i < e; i++) { r = r * (b % m) % m; inm++; }
    cout << "naiv: " << r % m << " inmultiri: " << inm << "\n";

    long long rr = 1, bb = b % m, ee = e, k = 0;    // ridicare la putere in timp logaritmic
    while (ee > 0)
    {
        if (ee % 2 == 1) { rr = rr * bb % m; k++; }
        bb = bb * bb % m; k++;
        ee = ee / 2;
    }
    cout << "rapid: " << rr % m << " inmultiri: " << k << "\n";

    long long x = a, y = c, pasi = 0;   // algoritmul lui Euclid: se numara impartirile cu rest
    while (y != 0)
    {
        long long t = x % y;
        x = y;
        y = t;
        pasi++;
    }
    cout << "euclid: " << x << " pasi: " << pasi << "\n";
    return 0;
}
